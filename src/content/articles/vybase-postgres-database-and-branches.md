---
title: "Vybase Postgres: SQL, Realtime Data, Offline Sync, and Branches"
description: "How to combine Postgres SQL tables and document collections in Vybase, add realtime and offline sync, and test backend changes on isolated branches."
pubDate: 2026-12-27T00:28:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-postgres-database-and-branches-cover.png
coverAlt: "Postgres, realtime, and branches — Vybase"
updatedDate: 2027-01-01
points:
  - "A Vybase project has both on PostgreSQL: SQL tables and collections of JSON documents."
  - "Use documents for data that must work offline, and SQL for orders, stock and reports. Both can update live."
  - "A new SQL table is closed to the app until you write its rules."
  - "Branches let you test a change of the structure before it reaches real data."
---

Most apps need two kinds of data storage. A booking system wants relational tables, foreign keys, and constraints. A user activity feed or a flexible settings object is often easier as a JSON document. Vybase gives each project both, on PostgreSQL, and adds realtime updates, offline sync, and branches for testing changes.

This article builds a small task app and shows when to use each part.

## Two data models in one project

| | Document collections | SQL database |
| --- | --- | --- |
| SDK entry point | `zyv.db.from("todos")` | `zyv.sql.from("todos")` |
| Structure | JSON documents, optional field types | Postgres tables, columns, constraints, views, indexes |
| Best for | Feeds, profiles, nested content, offline-first mobile data | Orders, inventory, bookings, reporting joins |
| Access control | Collection rules | Per-table rules; a table without rules is server-only |
| Live updates in the app | Yes | Yes, for tables the user may read |
| Offline sync | Yes | No, use document collections |

```text
Web or Flutter app (publishable key + user session)
        |
        v
Vybase API ---> access rules ---> Postgres
        |                          |-- document collections
        |                          |-- project SQL database
        +-- realtime events <------|
Server / Vybase Function (secret key)
        |
        +--> parameterized SQL, migrations
```

![Overview: Web or mobile app; Vybase API; PostgreSQL; Branches](https://blog.vybase.in/images/articles/vybase-postgres-database-and-branches-overview.png)

## Create a relational schema

Enable SQL in your project, then add a migration file under `vybase/migrations`. For example, `vybase/migrations/001_tasks.sql`:

```sql
CREATE TABLE projects (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE tasks (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  project_id bigint NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  owner_id text NOT NULL,
  title text NOT NULL CHECK (length(title) > 0),
  done boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX tasks_owner_id_idx ON tasks(owner_id);
```

Install the CLI, sign in once, and apply pending migrations. The CLI needs Node.js 22 or later:

```bash
npm install -D https://docs.vybase.in/downloads/vybase-cli.tgz
npx vybase login
npx vybase db migrate
```

Each migration runs once. Do not edit a migration that has already been applied; add a new file instead. The Console also has a table editor, a SQL editor with saved queries, and a relationship diagram. External Postgres tools can connect through the connection pooler.

A new SQL table is accessible only with the secret key until you set table rules. For a user-owned table, set read, create, update, and delete rules using expressions such as:

```text
auth.uid == doc.owner_id
```

For inserts, check the new row with `data.owner_id`. When a signed-in user inserts a row into a table with an `owner_id` column, Vybase fills that column from the user's identity if it is missing.

Install the JavaScript SDK in your app:

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

Then insert and read rows:

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME");

await zyv.sql.from("tasks").insert({ project_id: 1, title: "Write migration" });

const { data, error } = await zyv.sql.from("tasks").select({
  where: [["done", "eq", false]],
  order: ["id", "desc"],
});
```

Arbitrary SQL is available only to the secret key. Use parameters rather than string concatenation:

```js
// Server only
const server = createClient("https://api.vybase.in", process.env.VYBASE_SECRET_KEY);

const result = await server.sql.query(
  "SELECT project_id, count(*) AS open_tasks FROM tasks WHERE done = $1 GROUP BY project_id",
  [false],
);
```

The secret key bypasses table rules. Never ship it in browser or mobile code.

## Use documents for live app data

Create a `notes` collection in Console → Database and choose an owner-only rule. Then insert and query documents:

```js
const { data: note } = await zyv.db.from("notes").insert({
  title: "Release checklist",
  done: false,
  tags: ["launch"],
});

const { data: notes, nextCursor } = await zyv.db.from("notes").select({
  where: [["done", "eq", false]],
  order: ["created_at", "desc"],
  limit: 20,
});
```

Vybase sets `owner_id` from the signed-in user. Documents can be up to 1 MB. Collections also support sub-collections, such as `orders/42/items`, and time-to-live deletion based on a date field.

For concurrent updates, use server-side field operations instead of reading a value and writing it back:

```js
import { increment } from "@vybase/js";

await zyv.db.from("posts").update(postId, { likes: increment(1) });

await zyv.db.batch()
  .create("likes", { post: postId })
  .update("posts", postId, { likes: increment(1) })
  .commit();
```

A batch can contain up to 500 writes and applies all of them or none. Transactions are available when a write depends on a value you read first; Vybase retries the transaction if that data changed.

## Realtime updates, broadcast, and presence

Subscribe to a collection to receive changes that the current user is allowed to read:

```js
const sub = zyv.db.from("notes").subscribe((event) => {
  console.log(event.type, event.doc);
});

// When the view is destroyed:
sub.unsubscribe();
```

SQL tables work the same way. Each listener gets only the rows that the table's rules let that user read:

```js
const live = zyv.sql.from("tasks").subscribe((event) => {
  console.log(event.type, event.row);
});
```

For short-lived signals that should not be stored as documents, use channels:

```js
const room = zyv.channel("private-team-42");

room.on("broadcast", "typing", (event) => console.log(event));
await room.subscribe();
await room.track({ name: "Asha" });
await room.send("typing", { name: "Asha" });
```

Broadcast sends events such as typing indicators or cursor positions. Presence tracks who is online. Channels whose names start with `private-` require a signed-in user, and `user-<id>` channels are restricted to that user. Internally, realtime events are delivered to clients over Server-Sent Events.

Do not treat a `private-` prefix as a membership check for a specific team: it requires sign-in, but any signed-in user who knows the channel name may join. Keep sensitive data in collections protected by read rules.

## Work offline and sync later

Enable offline mode when creating the client:

```js
const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME", {
  offline: true,
});

const { data, fromCache } = await zyv.db.from("notes").select();

const { pending } = await zyv.db.from("notes").insert({
  title: "Written on the train",
  done: false,
});

zyv.db.offline.onSync(({ pending, errors }) => {
  console.log(pending, "waiting", errors);
});
```

The JavaScript SDK stores offline data in IndexedDB; the Flutter SDK stores it in a file on the device. Previously read data is shown without a connection. Offline writes appear immediately and are sent when the network returns. Mark a collection as "keep offline" if the device should hold a full copy.

Conflicts are resolved per field, with the last write winning. If two devices change different fields of the same document, both changes survive. If the server refuses a queued write, for example because a rule no longer allows it, the error is reported through `onSync`. The offline cache holds up to 50 MB and drops the oldest data first. On a shared device, call `zyv.db.offline.clear()` when the user signs out.

## Test changes on a branch

A branch is a separate project containing a copy of your backend structure:

- SQL tables, views, indexes, functions, and migration history.
- Sign-in settings, collections, buckets, rules, and email templates.
- Function code, schedules, triggers, and auth hooks.

It has its own keys. Production data, users, files, and secret values are not copied. Seed the branch with test data from `vybase/seed.json` and `vybase/seed.sql`.

```bash
npx vybase branch create add-priority

# Test the new migration and rules against the branch, then review the merge.
npx vybase branch merge add-priority
```

Merging shows a preview before applying configuration, new SQL migrations, and changed function code. Data is never merged back. This differs from Neon branches, which can branch the data itself. Vybase's approach keeps customer records out of development environments, at the cost of requiring representative seed data.

## Search, history, and recovery

Document collections support full-text search with typo tolerance, geographic queries, and vector search. A GraphQL endpoint at `/graphql/v1` covers both collections and SQL tables under the same access rules.

Data Time Machine keeps document history: 1 day on Free, 7 on Launch, and 30 on Pro and Studio. You can restore a single document or preview restoring a whole collection. Daily encrypted backups of document data are kept for 3 days on Free, 7 on Launch, 14 on Pro, and 30 on Studio. Restore into a test project first. Point-in-time recovery is available on Pro (7 days) and Studio (7 days).

Project owners can export everything, including plain Postgres SQL:

```bash
npx vybase export prj_REPLACE_ME --out backup.zip
```

## Plan limits

| Limit | Free | Launch | Pro | Studio |
| --- | ---: | ---: | ---: | ---: |
| Database storage, documents and SQL together | 1 GB | 3 GB | 7 GB | 30 GB |
| Document requests/month | 3,000,000 | 5,000,000 | 10,000,000 | 50,000,000 |
| SQL connections | 5 | 10 | 20 | 40 |
| Branches | 0 | 1 | 3 | 5 |

If a SQL database exceeds its size limit, it becomes read-only until you delete data or upgrade. Free projects are not paused for inactivity.

Create a database in the [Vybase Console](https://console.vybase.in). The [SQL documentation](https://docs.vybase.in/sql/) and [branches guide](https://docs.vybase.in/branches/) cover configuration in more detail, and [Vybase](https://vybase.in) has an overview of the rest of the platform.

— Hamza Ali · Founder & CEO, Vybase Platforms
