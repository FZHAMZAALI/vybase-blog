---
title: "Vybase Hosting, File Storage, Serverless Functions, and Background Queues"
description: "Deploy a website, store public and private files, run TypeScript functions, and move slow work into retryable background queues."
pubDate: 2026-12-27T00:26:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-hosting-storage-and-edge-functions-cover.png
coverAlt: "Hosting, storage, and functions — Vybase"
updatedDate: 2027-01-01
points:
  - "One project has hosting, file storage, functions and background queues, so a release needs no second provider."
  - "Hosting covers static sites and server-rendered ones such as Next.js, Nuxt, SvelteKit, Astro and Remix. Python, Go and Docker aren't supported."
  - "Free has 5 GB of files, and one file can be up to 5 GB. Any S3 tool can connect."
  - "Functions run in Mumbai, close to the database."
---

A typical web release needs a place to serve the frontend, a bucket for user files, server-side code for secrets and webhooks, and a background worker for jobs that should not hold up a request. Vybase includes all four in one project. This article shows how they fit together using an online shop as an example.

```text
Customer browser
   |-- static pages ------> CDN <---- Vybase Hosting
   |-- file upload -------> Storage API ---> Buckets
   |-- API request -------> Vybase Function ---> Postgres
                                  |
                                  +--> Queue ---> worker function
```

## Deploy a website

Install the CLI in your project and sign in once. It needs Node.js 22 or later:

```bash
npm install -D https://docs.vybase.in/downloads/vybase-cli.tgz
npx vybase login
```

Then build your frontend and deploy it:

```bash
npm run build
npx vybase deploy --site my-shop --preview
npx vybase deploy --site my-shop
```

The CLI looks for common output folders such as `dist`, `build`, `out`, `public`, and Flutter's `build/web`. It does not upload `.env` files or `node_modules`. Use a preview deployment to review a change before sending it to production.

You can also upload files in the Console or connect a GitHub repository. GitHub integration builds on push and creates preview deployments for pull requests. If a release is broken, roll back to an earlier deployment.

For a single-page app, put a `vybase.json` file in the build folder:

```json
{
  "spa": true,
  "redirects": [
    { "source": "/old/:slug", "destination": "/new/:slug" }
  ],
  "rewrites": [
    { "source": "/api/*", "function": "api" }
  ],
  "headers": [
    {
      "source": "/*",
      "headers": [{ "key": "X-Frame-Options", "value": "DENY" }]
    }
  ]
}
```

The rewrite sends `/api/*` requests on your own site to a function named `api`, which avoids cross-origin requests from the browser.

### Static sites and server rendering

Static hosting covers React/Vite, Flutter web, exported Next.js, Astro, and plain HTML. Vybase also builds server-rendered sites from GitHub, including Next.js with API routes, Nuxt, SvelteKit with adapter-node, Astro with `@astrojs/node`, and Remix. A plain Node server can run as well.

Server-rendered sites start on the first request and stop after 10 minutes without traffic. Paid plans can keep a server always on. Python, Go, and Docker container deployments are not currently supported by Vybase Hosting.

Static files are served through a CDN and cleared when you deploy. Attach a custom domain and Vybase provisions HTTPS. Default site addresses are on a separate hosting domain, which keeps user-hosted sites apart from the main Vybase application domains.

| Hosting limit | Free | Launch | Pro | Studio |
| --- | ---: | ---: | ---: | ---: |
| Sites | 50 | 100 | 200 | 500 |
| Size per site | 100 MB | 250 MB | 1 GB | 2 GB |
| Deployments/day | 200 | 300 | 500 | 800 |
| Custom domains | 3 | 5 | 10 | 30 |
| Server-rendering memory | 256 MB | 256 MB | 512 MB | 1 GB |
| Always-on servers | 0 | 1 | 3 | 5 |

Every deployment is scanned for leaked secret keys. If the scanner finds one, it reports the file and warns the team. The deployment is not blocked, so treat that warning as an incident: remove the key, rotate it, and redeploy.

Once a site is live, you can package it as a signed Android app without setting up Android Studio. See [Vybase Web-to-APK](https://blog.vybase.in/articles/vybase-web-to-apk-android-app-builder/).

![Overview: Hosting; File storage; Functions; Queues](https://blog.vybase.in/images/articles/vybase-hosting-storage-and-edge-functions-overview.png)

## Store files in buckets

Vybase Storage keeps uploaded files in object storage. Your application talks to buckets, and Vybase enforces bucket permissions before serving or accepting a file.

Use a **public bucket** for product photos and other assets anyone may view. Use a **private bucket** for invoices, identity documents, and user uploads. By default, signed-in users can upload only inside their own `<user_id>/` folder.

Install the JavaScript SDK in the app:

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME", {
  projectId: "prj_REPLACE_ME",
});

// user is the signed-in user; file comes from an <input type="file">
await zyv.storage.from("avatars").upload(user.id + "/me.png", file, {
  upsert: true,
});

const thumb = zyv.storage.from("avatars").getPublicUrl(user.id + "/me.png", {
  width: 256,
  quality: 80,
});

// Private bucket: a temporary link valid for one hour
const { data: signed } = await zyv.storage
  .from("docs")
  .createSignedUrl(user.id + "/invoice.pdf", 3600);
```

Public image URLs can resize images and serve AVIF or WebP. Private files are checked on every request and are not stored in the shared CDN cache. Anyone who has a signed link can open that file until the link expires, so keep expiry times short.

### Large files and S3 tools

A bucket can allow files up to 5 GB. The JavaScript and Flutter SDKs upload files over 6 MB in resumable chunks:

```js
const controller = new AbortController();

const { data, error } = await zyv.storage
  .from("videos")
  .upload(user.id + "/demo.mp4", videoFile, {
    onProgress: (p) => console.log(p.percent),
    signal: controller.signal,
  });
```

If the connection drops, uploading the same file again can resume; unfinished uploads are kept for 24 hours. Downloads support range requests, so browsers can seek through video.

For backups or existing tooling, create S3 access keys under Console → Storage → Place and keys. The endpoint is `https://api.vybase.in/storage/v1/s3`, using region `auto` and path-style addressing. An S3 key has full access to the project's buckets, so keep it on a server.

| Storage limit | Free | Launch | Pro | Studio |
| --- | ---: | ---: | ---: | ---: |
| File storage per account | 5 GB | 10 GB | 25 GB | 100 GB |

## Write server functions

Vybase Functions run TypeScript or JavaScript in sandboxed workers. They sit behind the CDN, but the function code itself runs on Vybase's server in Mumbai, close to the database. They are not executed in every CDN location worldwide.

With the CLI from the first section, create a function, try it on your machine, and deploy it:

```bash
npx vybase functions new hello
npx vybase functions serve
npx vybase functions deploy --project prj_REPLACE_ME
```

A function uses the standard Request and Response APIs:

```ts
// vybase/functions/hello/index.ts
export default async function (req: Request, ctx) {
  const { name } = await req.json();
  return Response.json({ message: "Hello " + name, user: ctx.user?.id });
}
```

Call it from the app:

```js
const { data, error } = await zyv.functions.invoke("hello", {
  body: { name: "Asha" },
});
```

Each function has one of three access modes:

| Access | Who can call it | Example |
| --- | --- | --- |
| `signed_in` (default) | A user with a valid access token | Create an order |
| `public` | Anyone | A payment webhook that verifies the provider's signature |
| `secret` | Only callers with the secret key | Internal administration |

Store third-party credentials as function secrets and read them from `process.env`. Functions can also run on a cron schedule in a chosen time zone, or react to authentication, database, storage, and form events.

```ts
export async function scheduled(event, ctx) {
  // Schedule: 0 9 * * *, time zone Asia/Kolkata
  console.log("Daily report", event.scheduled_time);
}
```

| Function limit | Free | Launch | Pro | Studio |
| --- | ---: | ---: | ---: | ---: |
| Calls/month | 500,000 | 1,000,000 | 2,000,000 | 10,000,000 |
| Timeout | 30 s | 60 s | 150 s | 150 s |
| Memory | 256 MB | 256 MB | 512 MB | 1 GB |
| Concurrency | 5 | 10 | 25 | 50 |
| Schedules | 10 | 20 | 50 | 100 |
| Minimum cron interval | 5 min | 5 min | 1 min | 1 min |

## Move slow work to queues

Do not make a checkout request wait while you send email, resize data, or call a slow external API. Save the order, enqueue a job, and return a response.

Create a queue in the Console and link it to a function. Then send messages from a server or another function using the secret key:

```js
const server = createClient(
  "https://api.vybase.in",
  process.env.VYBASE_SECRET_KEY,
);

await server.queues.send(
  "order-emails",
  { orderId: "ord_123", to: "asha@example.com" },
  { delaySeconds: 10, dedupeKey: "order-email-ord_123" },
);
```

The linked function receives the message in its event handler:

```ts
import { createClient } from "@vybase/js";

export async function event(e, ctx) {
  const { message } = e;
  const server = createClient(
    process.env.VYBASE_URL,
    process.env.VYBASE_SECRET_KEY,
  );

  const { error } = await server.email.send(
    {
      to: message.body.to,
      subject: "We received your order",
      text: "Order " + message.body.orderId + " has been received.",
    },
    { idempotencyKey: "order-email-" + message.body.orderId },
  );

  if (error) throw new Error(error.message);
}
```

If the handler throws or returns a server error, Vybase retries after 10 seconds, 1 minute, 5 minutes, 30 minutes, and 2 hours. After the final attempt, the message is marked dead and kept for 7 days, during which you can retry it from the Console. Deduplication applies while a message with the same key is waiting, so it does not replace idempotency in the consumer.

You can also run your own worker with `pull`, `ack`, and `nack`. A pulled message is leased for a visibility period; if the worker does not acknowledge it, the message becomes available again.

### Durable workflows

For a process with several steps and long waits, wrap the event handler in a workflow:

```ts
import { workflow } from "@vybase/js/workflow";

export const event = workflow(async (input, step) => {
  const order = await step.run("load-order", async () => {
    return { id: input.orderId };
  });

  await step.sleep("wait-one-day", 86400);

  await step.run("send-follow-up", async () => {
    console.log("Follow up on", order.id);
    return true;
  });
});
```

Start it with `server.workflows.start("function-name", { orderId: "ord_123" })`. Completed step results are saved, and a failed run retries from the failed step. Nothing runs while a workflow is sleeping.

| Queue limit | Free | Launch | Pro | Studio |
| --- | ---: | ---: | ---: | ---: |
| Queues | 5 | 10 | 50 | 100 |
| Queue messages/month | 50,000 | 200,000 | 2,000,000 | 5,000,000 |
| Workflow runs/month | 5,000 | 20,000 | 200,000 | 500,000 |

A reasonable order for adopting these services is to deploy the frontend first, add a private bucket for user files, put privileged operations in functions, and move anything slow or retryable into a queue.

Deploy your first site from the [Vybase Console](https://console.vybase.in). Read the guides for [hosting](https://docs.vybase.in/hosting/), [functions](https://docs.vybase.in/functions/), and [queues](https://docs.vybase.in/queues/), or explore [Vybase](https://vybase.in).

— Hamza Ali · Founder & CEO, Vybase Platforms
