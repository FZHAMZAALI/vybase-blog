---
title: "Vybase Storage Regions: Global and the India Option"
description: "Where Vybase keeps your app's files, what Global and India cost, how to ask for India, and what the choice does not change."
pubDate: 2027-01-01T06:10:00Z
category: Guides
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-storage-global-and-india-cover.png
coverAlt: "Vybase Storage Regions: Global and the India Option"
points:
  - "Your app's files are in Global unless you choose another place."
  - "India is offered only where the region is enabled. If it isn't open for your project, your files stay in Global."
  - "The choice covers your app's files. Websites, databases, mail and backups have their own places."
faq:
  - q: "Where does Vybase keep my app's files?"
    a: "In Global, unless you change it. Open Storage, then Change place, to see where your project's files are now."
  - q: "Can I keep files in India?"
    a: "Only where the India region is enabled. If it isn't open for your project yet, Vybase notes your request, and the files stay in Global until you confirm the move."
  - q: "What does extra file storage cost?"
    a: "On the Free plan one extra GB costs ₹3 for a full month in Global and ₹5 in India. Paid plans get 5% to 15% off. You approve every purchase yourself."
  - q: "Are downloads from India free?"
    a: "Each account has 100 GB of India downloads a month. After that you can add blocks of 10 GB for ₹30 on Free, less on paid plans. Nothing is bought without you."
  - q: "Does the choice move my database or website?"
    a: "No. It covers the files your app stores in buckets. Databases, websites, mail and backups have their own places."
---

Vybase keeps your app's files in **Global** unless you choose another place. **India** is the second place, and it is offered only where the region is enabled. If it isn't open for your project yet, choosing it only notes your wish, and the files stay where they are. You see the current place in the console under **Storage → Change place**.

![Overview: Global; India; Move; Not covered](https://blog.vybase.in/images/articles/vybase-storage-global-and-india-overview.png)

## Which place should you choose?

Choose Global if your readers are spread out or you want the lowest price. Choose India if your files should stay in the country, and only after the console shows India as open.

| | Global | India |
| --- | --- | --- |
| Available | Always, it is the default | Only where the region is enabled |
| Public files | Copied near your readers for up to an hour | Not copied to other places by default |
| One extra GB for a full month, on Free | ₹3 | ₹5 |
| Downloads | Not counted | 100 GB a month for each account, then blocks of 10 GB |

Say that files are in India only when the console says so. A request is not a move.

## How much room do you get?

The room is counted for the whole account, across all your projects. These are the numbers on the [price list](https://vybase.in/pricing/):

| Plan | App files |
| --- | ---: |
| Free | 5 GB |
| Launch | 10 GB |
| Pro | 25 GB |
| Studio | 100 GB |

You can add more by the GB for the rest of the month. Paid plans get a discount on it: 5% on Launch, 10% on Pro and 15% on Studio. Room bought for Global can't be used for India.

## What do India downloads cost?

Each account has 100 GB of India downloads a month. Past that, you can add blocks of 10 GB. A block costs ₹30 on Free, ₹28.50 on Launch, ₹27 on Pro and ₹25.50 on Studio.

An example: 120 GB of downloads need two extra blocks. On Free that is ₹60. If you don't add a block, downloads from India stop a little after the limit, with the error `download_limit`, until the next month. Your files stay safe. The month starts at midnight UTC, which is 5:30 in the morning in India.

## How do you change the place?

1. Open **Storage → Change place** and read where the files are now.
2. Check the room you have under **Plan & billing**.
3. Choose the new place and confirm it. New uploads go there at once.
4. Files you already have move in the background. Each copy is checked before Vybase switches to it, and the app keeps running.
5. Wait until the sign for moving files is gone, then open a file you know.

## What stays the same in your code?

Everything. Buckets, rules, signed links and the SDK work the same in both places.

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME", {
  projectId: "prj_REPLACE_ME",
});

// user is the signed-in user, file comes from an <input type="file">
await zyv.storage.from("invoices").upload(user.id + "/bill.pdf", file);

const { data: signed } = await zyv.storage
  .from("invoices")
  .createSignedUrl(user.id + "/bill.pdf", 3600);
```

Use a private bucket for bills and identity papers, wherever the files are. For S3 tools the region is always `auto`: that is a setting of the interface and has nothing to do with Global or India.

## What does the choice not cover?

It covers the files your app stores in buckets. Databases, websites, mail and backups have their own places. If a rule tells you where data has to be, check each of them on its own.

It also has nothing to do with [Vybase Drive](https://blog.vybase.in/articles/vybase-drive-mail-workspace-connect/). Drive holds a person's own files and has its own room.

The full steps, with errors and upload limits, are in the [storage guide](https://docs.vybase.in/storage-guide/). For buckets, big files and image sizes, read [Vybase Hosting, File Storage, Serverless Functions, and Background Queues](https://blog.vybase.in/articles/vybase-hosting-storage-and-edge-functions/).

— Hamza Ali · Founder & CEO, Vybase Platforms
