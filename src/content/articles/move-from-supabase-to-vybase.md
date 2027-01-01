---
title: "Move From Supabase to Vybase, Step by Step"
description: "Move people with their passwords, then tables, rules and files from Supabase to Vybase. Your old project stays as it is until you switch."
pubDate: 2027-01-01T06:20:00Z
category: Guides
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/move-from-supabase-to-vybase-cover.png
coverAlt: "Move From Supabase to Vybase, Step by Step"
points:
  - "People keep their ID and their password. They sign in once more after the switch."
  - "Tables move with pg_dump and psql, files with rclone. Row Level Security policies you write again as rules."
  - "Do a full practice run with a test project first."
faq:
  - q: "Do people need a new password after the move?"
    a: "No. People with a password keep it, and they keep their ID. They only have to sign in once more, because sessions don't move."
  - q: "What happens to people who sign in with Google?"
    a: "They move with the same ID and email. Turn on the Google method in your Vybase project before you switch."
  - q: "Do Row Level Security policies move?"
    a: "No. You write them again as rules for each table. Until you do, a table opens only with the secret key, so nothing is open by accident."
  - q: "Does my Supabase project change during the move?"
    a: "Your data there stays as it is. The commands only read from it. Keep the project for some weeks after the switch."
  - q: "Are anonymous users moved?"
    a: "No. Only people with an account are moved."
---

You can move from Supabase to Vybase in seven steps: prepare, move the people, move the tables, write the rules, move the files, change the app, and switch. People keep their ID and their password. Your data in Supabase stays as it is until you switch, so you can practise the whole move first.

I make Vybase, so I have an interest in this. If you are still deciding, read the [comparison of Vybase, Firebase, Supabase, Neon and Appwrite](https://blog.vybase.in/articles/vybase-vs-firebase-supabase-neon/) first. This page is for people who have decided.

## What moves, and what do you write again?

Most things move with a command. Policies and some calls in your app you write again.

![The table What moves, and what you write again in the Vybase guide: users, tables, policies, storage buckets, functions and realtime.](https://blog.vybase.in/images/articles/move-from-supabase-docs.png)

*The guide on docs.vybase.in on 1 January 2027.*

Check the space before you start. Documents and SQL share one amount for each account: 1 GB on Free, 3 GB on Launch, 7 GB on Pro and 30 GB on Studio. The full list is on the [price page](https://vybase.in/pricing/).

## Step 1: How do you prepare?

Install the command line tool, sign in, and make a project with SQL turned on. You need Node.js 22 or later, and `psql` and `pg_dump` on your computer.

```bash
npm install -D https://docs.vybase.in/downloads/vybase-cli.tgz
npx vybase login
npx vybase projects create "My app"
npx vybase db enable --project prj_REPLACE_ME
```

The last command prints a connection string once. Keep it in your terminal as `VYBASE_DB_URL`, and the one from Supabase as `SUPABASE_DB_URL`. Use Supabase's direct connection. If your network has only IPv4, use its session pooler. Supabase explains both on [its own page](https://supabase.com/docs/guides/database/connecting-to-postgres) (read on 31 December 2026).

## Step 2: How do people keep their passwords?

You take the list of users with their password hashes and give it to the import command. A hash is a scrambled form of a password. It doesn't show the password, but the password still works with it after the move.

```bash
psql "$SUPABASE_DB_URL" -At -c "select json_agg(u) from (
  select id, email, encrypted_password, email_confirmed_at, phone, phone_confirmed_at,
         raw_user_meta_data, created_at, last_sign_in_at
  from auth.users) u" > users.json

npx vybase import supabase --project prj_REPLACE_ME --users users.json
```

The command says how many people it moved, how many keep their password, and whom it skipped. Treat `users.json` like a list of passwords: never put it in Git, and delete it when you are done.

## Step 3: How do you move the tables?

First the structure, then the data. Take the structure without owners and permissions:

```bash
pg_dump "$SUPABASE_DB_URL" --schema=public --schema-only \
  --no-owner --no-privileges > schema.sql
```

Open `schema.sql` in an editor and take out four things:

- `CREATE SCHEMA public` and `COMMENT ON SCHEMA public`, because that schema exists already
- `CREATE POLICY` and `ENABLE ROW LEVEL SECURITY`
- constraints that refer to `auth.users`. Each one has two lines, `ALTER TABLE ONLY …` and `ADD CONSTRAINT …`
- functions and defaults that call `auth.uid()`

Then load both:

```bash
psql "$VYBASE_DB_URL" -v ON_ERROR_STOP=1 -f schema.sql

pg_dump "$SUPABASE_DB_URL" --schema=public --data-only \
  --no-owner --no-privileges > data.sql
psql "$VYBASE_DB_URL" -v ON_ERROR_STOP=1 -1 -f data.sql
```

The `-1` loads everything or nothing. If the load fails, no half of it stays behind.

## Step 4: What replaces Row Level Security?

Rules for each table. A table without rules opens only with the secret key, so your app sees nothing until you add them. A policy such as `auth.uid() = user_id` becomes this in `vybase.config.json`:

```json
{
  "version": 1,
  "sql": {
    "enabled": true,
    "tables": {
      "todos": {
        "rules": {
          "read": "auth.uid == doc.user_id",
          "create": "auth.uid == doc.user_id",
          "update": "auth.uid == doc.user_id",
          "delete": "auth.uid == doc.user_id"
        }
      }
    }
  }
}
```

Look at the change, then send it:

```bash
npx vybase config plan
npx vybase config push
```

If a column is called `owner_id`, Vybase fills it in for a signed-in person. With another name your app sends it, as before.

## Step 5: How do you copy the files?

With rclone, because both sides speak the S3 protocol. Create the buckets in Vybase first. Then make an access key on each side: in Vybase under **Storage → Place and keys**, in Supabase in the [storage settings](https://supabase.com/docs/guides/storage/s3/authentication). Add the Vybase side to rclone like this:

```bash
rclone config create vybase s3 provider=Other \
  endpoint=https://api.vybase.in/storage/v1/s3 \
  region=auto \
  access_key_id="$VYBASE_S3_ACCESS_KEY" \
  secret_access_key="SECRET_VALUE" \
  force_path_style=true
```

Add Supabase as a second one in the same way, with the endpoint and region that its storage settings show. Then copy one bucket after the other:

```bash
rclone copy supabase:documents vybase:documents
```

These keys open all files of the project, so keep them on your computer or server and never in the app. If a bucket uses the rule **owner**, each path has to begin with the person's ID, `<user id>/…`.

## Step 6: What changes in the app?

The client and the database calls. Sign-in, upload and function calls look almost the same.

| Supabase | Vybase |
| --- | --- |
| `createClient(url, anonKey)` | `createClient("https://api.vybase.in", "pk_…")` |
| `supabase.auth.signInWithPassword(…)` | `vybase.auth.signInWithPassword(…)` |
| `getSession()` gives `data.session` | `getSession()` gives the session in `data` |
| `supabase.from("todos").select().eq("done", false)` | `vybase.sql.from("todos").select({ where: [["done", "eq", false]] })` |
| `supabase.from("todos").insert(row)` | `vybase.sql.from("todos").insert(row)` |
| `supabase.storage.from("a").upload(path, file)` | `vybase.storage.from("a").upload(path, file)` |
| `supabase.functions.invoke("hello", { body })` | `vybase.functions.invoke("hello", { body })` |

Both return `{ data, error }`, so most of your error handling can stay. The code of Edge Functions you move by hand, see [Functions](https://docs.vybase.in/functions/). Realtime works with other calls, see [Realtime](https://docs.vybase.in/realtime/).

## Step 7: When is it safe to switch?

When these checks pass:

1. Each table has the same number of rows on both sides.
2. A test person who existed before can sign in with the old password.
3. Two test people can't see each other's rows.

Then stop writes in the old app, move the last changes, and publish the new version.

Keep the Supabase project for some weeks. Delete it only after you have restored a [backup](https://docs.vybase.in/backups/) of the new one once, as a test.

## Should you practise first?

Yes. Every project is different: extensions, triggers and old functions can need a change that no guide can list. Do all seven steps with a test project, write down what you had to change, and do the real move with those notes beside you.

The guide with every command is [Move from Supabase to Vybase](https://docs.vybase.in/from-supabase/). If you come from Firebase, there is [one for that too](https://docs.vybase.in/from-firebase/).

— Hamza Ali · Founder & CEO, Vybase Platforms
