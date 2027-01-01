---
title: "Vybase Email, Push Notifications, Remote Config, Calls, and Analytics"
description: "A practical guide to transactional email, Vybase Mail inboxes, push notifications, feature flags, WebRTC calls, analytics, and centralized logs."
pubDate: 2026-12-27T00:24:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-mail-push-remote-config-and-calls-cover.png
coverAlt: "Email, push, calls, and growth — Vybase"
updatedDate: 2027-01-01
points:
  - "Every plan includes 5,000 emails from your app a month."
  - "Web push needs no separate project, and reaches Android apps built with Vybase."
  - "Remote Config changes your app without a new release, and can test two versions against each other."
  - "One-to-one voice and video calls are built in: 1,000 minutes a month on Free. Group calls aren't."
---

After users can sign in and save data, an app still needs to reach them: an order receipt by email, a notification when the order is ready, a support conversation, or a video call. Vybase includes these services in the same project, along with remote configuration and analytics for changing and measuring the app after release.

This article follows an order through a small delivery app and shows which service handles each step.

```text
Order placed
   |-- Transactional email --> customer receipt
   |-- Push notification ----> "Your order is ready"
   |-- Vybase Mail <---------> customer writes to support
   |-- Vybase Calls ---------> customer calls the driver
   |-- Analytics ------------> record checkout and delivery events

Remote Config --> decides which checkout experience the customer sees
Logs -----------> search across all of the above when something fails
```

## Transactional email

Use transactional email for messages your application sends automatically: welcome emails, receipts, invitations, and alerts. Send only from a trusted server or a Vybase Function, because sending requires the secret key. On your own server, install the SDK first:

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

```js
import { createClient } from "@vybase/js";

const server = createClient(
  "https://api.vybase.in",
  process.env.VYBASE_SECRET_KEY,
);

const { data, error } = await server.email.send(
  {
    to: "asha@example.com",
    subject: "Your order is confirmed",
    text: "We received order ord_123 and will notify you when it ships.",
  },
  { idempotencyKey: "order-confirmation-ord_123" },
);

if (error) throw new Error(error.message);
console.log(data.id);
```

You can start with Vybase's shared sender and later verify your own domain. Add the domain under Email in the Console and copy the verification and signing records into DNS. If the domain already has an SPF record, merge the required values into that record instead of publishing a second SPF record.

The email API supports templates, CC and BCC, attachments up to 10 MB, scheduled sending up to 30 days ahead, and batches of up to 100 emails. Open and click tracking are optional, and signed webhooks can notify your server about delivery events.

An accepted API request does not mean the message reached the inbox. Use the returned message ID to check its event timeline. Every plan includes 5,000 transactional emails per month. New projects are limited to 100 emails per day during their first 7 days. Beyond the monthly allowance, prepaid packs include 10,000 emails for ₹99 or 100,000 for ₹999.

![Overview: Email and Mail; Push; Remote Config; Calls](https://blog.vybase.in/images/articles/vybase-mail-push-remote-config-and-calls-overview.png)

## Vybase Mail for human inboxes

Transactional email is one-way application traffic. **Vybase Mail** is for people reading and answering messages, such as `support@` or `hello@` on your domain.

A verified developer account can create two free mailboxes at `inbox.vybase.in` from [Vybase Workspace](https://workspace.vybase.in), then read them at [Vybase Mail](https://mail.vybase.in). For a custom domain, verify the domain in your project's Email service and configure the required mail records. Keep your existing MX records until you have confirmed that receiving on the new setup works.

| Plan | Custom-domain mailboxes | Size per mailbox | Mailbox sends/day |
| --- | ---: | ---: | ---: |
| Free | 2 | 1 GB | 500 |
| Launch | 5 | 1 GB | 500 |
| Pro | 20 | 1 GB | 1,000 |
| Studio | 50 | 1 GB | 2,000 |

New free accounts are limited to 100 mailbox sends per day for their first week. Custom domains can also have forwarding addresses, and forwarding only goes to addresses you have confirmed.

The mail client includes conversations, labels, filters, snooze, drafts, undo send, scheduled sending, and search operators such as `from:`, `subject:`, `has:attachment`, and `is:unread`. Remote images are hidden until the reader allows them, which blocks common open-tracking pixels. You can export a mailbox as an `mbox` file.

You can share a mailbox with teammates. Shared members can see the whole inbox, so share a dedicated support address rather than a personal mailbox that receives sign-in codes. Vybase Mail does not currently provide IMAP or SMTP access for external mail clients.

## Push notifications

Web push works without creating a separate push project. Ask for permission after a user action, such as clicking a "Notify me" button:

```js
const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME");

document.querySelector("#notify").addEventListener("click", async () => {
  await zyv.push.enable();
  await zyv.push.subscribe("offers");
});

zyv.push.onMessage((message) => {
  console.log("Notification while app is open:", message.title);
});
```

Sites on Vybase Hosting already serve the required service worker, and web push also reaches Android apps built with [Vybase Web-to-APK](https://blog.vybase.in/articles/vybase-web-to-apk-android-app-builder/). Native Android apps register a device token through the project's Android push configuration.

Send notifications from your server:

```js
await server.push.send({
  title: "Your order is ready",
  body: "Collect it from the front counter.",
  url: "/orders/ord_123",
  to: { users: [userId] },
});

await server.push.send({
  title: "Weekend offers",
  to: { topic: "offers" },
  sendAt: "2027-01-02T04:30:00Z",
});
```

A notification can target specific users, a topic, or everyone. Scheduled sends can be up to 30 days ahead and can be cancelled before sending. If the app is open, Vybase delivers the message over its realtime connection. The Console records sent, delivered, failed, and opened notifications. The current plan catalog lists push notifications as unlimited on every plan.

## Remote Config and A/B tests

Remote Config stores boolean, text, number, and JSON values that your app reads at runtime. Use it to change a banner, disable a feature, or roll out a new checkout without redeploying.

```js
await zyv.config.fetch({
  defaults: {
    welcome_text: "Welcome",
    new_checkout: false,
  },
  attributes: { plan: "gold" },
});

if (zyv.config.get("new_checkout", false)) {
  showNewCheckout();
}
```

Each value has a default and ordered rules. Rules can match platform, app version, country, selected users, sign-in state, attributes sent by the app, or a percentage of devices. The first matching rule wins. Percentage rollouts are stable, so the same device keeps receiving the same result.

An A/B test assigns devices to variants and measures a goal event, such as `purchase`. The Console shows each variant's conversion rate and the change against the control. You can stop the test and make the winning variant the default.

Values are cached on the device and refreshed every five minutes. Do not put secrets in Remote Config: every value delivered to a client can be read by that client. Enforce permissions and pricing on the server.

## Voice and video calls

Vybase Calls provides one-to-one WebRTC calls between signed-in users. Mount the ready-made interface once after sign-in:

```js
zyv.calls.mountUI();

document.querySelector("#call-driver").addEventListener("click", async () => {
  await zyv.calls.start({ to: driverUserId, video: false });
});
```

Set `video: true` for a video call. The built-in screen handles incoming ringing, accepting, declining, muting, and switching the camera. If the recipient's app is closed, Vybase can ring through a push notification. A call that is not answered within 45 seconds is marked missed.

Media travels directly between devices when possible. If a network blocks the direct connection, it goes through a relay. You can use Vybase's relay or configure your own. For a custom interface, use the lower-level incoming-call and media-stream events. Flutter apps can use the `vybase_calls` package.

| Plan | Call minutes/month |
| --- | ---: |
| Free | 1,000 |
| Launch | 3,000 |
| Pro | 10,000 |
| Studio | 25,000 |

After the included minutes, calls cost ₹0.10 per minute from the prepaid wallet. If there is no credit, a new call fails with `call_limit`. Group calls are not part of the current Calls service.

## Analytics

Vybase Analytics counts signed-in activity automatically. In browsers, the SDK also records visits, page views, and uncaught errors. Add custom events for actions that matter to your product:

```js
zyv.analytics.screen("Checkout");

zyv.analytics.track("purchase", {
  plan: "monthly",
  items: 2,
});
```

The Console shows active users, retention, top screens, custom events, errors, countries, devices, and app versions. Analytics does not store names, email addresses, or IP addresses; it uses a random device identifier and derives approximate location from the network.

Analytics is enabled by default in browsers. If your audience requires consent before tracking, disable automatic collection and account for that in your app's consent flow:

```js
const privateClient = createClient(
  "https://api.vybase.in",
  "pk_REPLACE_ME",
  { analytics: false },
);

// Or let one user opt out on their device:
zyv.analytics.optOut();
```

Raw analytics events are retained for 30 days on Free, 90 on Launch, and 365 on Pro and Studio. Daily totals are kept longer.

## Search logs across services

When a customer says they did not receive a receipt, open Console → Logs and search for the user ID, order-related text, or message ID. The same search covers sign-ins, function calls, site requests, deployments, emails, push notifications, AI requests, queues, workflows, and calls.

```bash
curl -G "https://api.vybase.in/v1/platform/projects/prj_REPLACE_ME/logs/search"   -H "Authorization: Bearer $VYBASE_ACCESS_TOKEN"   --data-urlencode "q=usr_REPLACE_ME"   --data-urlencode "level=error"   --data-urlencode "since=24h"   --data-urlencode "services=functions,queues"
```

Each service has its own retention period; function logs, for example, are kept for 3 days on Free and 14 days on Pro. An AI assistant connected to Vybase MCP can run the same kind of search with `search_logs`. Avoid writing passwords, access tokens, or full personal records into application logs.

## Put it together

| Need | Service |
| --- | --- |
| Automated receipt or password-related app message | Transactional email |
| A support address people can reply to | Vybase Mail |
| Immediate alert on web or Android | Push notifications |
| Change behavior without a release | Remote Config |
| Live conversation between two users | Vybase Calls |
| Measure usage and experiment results | Analytics |
| Diagnose a failed request | Logs |

Open your project in the [Vybase Console](https://console.vybase.in), read the [email](https://docs.vybase.in/email/), [push](https://docs.vybase.in/push/), and [calls](https://docs.vybase.in/calls/) documentation, or explore [Vybase](https://vybase.in).

— Hamza Ali · Founder & CEO, Vybase Platforms
