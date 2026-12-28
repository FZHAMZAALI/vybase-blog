---
title: "Vybase Storage Regions: Global Zero-Egress Files and an India Region in Mumbai"
description: "Choose Global or India for a Vybase project's app files. Global copies public files near readers with no download fee. India keeps those files in Mumbai. Sites, mail, and backups stay on their own stores."
pubDate: 2026-12-28T16:30:00Z
category: Guides
author: Hamza Ali
authorRole: "Founder & CEO, Zyvraon Terminals Pvt Ltd"
featured: false
cover: /images/articles/vybase-storage-global-and-india-cover.png
coverAlt: "Vybase Storage — Global and India file regions"
faq:
  - question: "Does Vybase Storage have an India region?"
    answer: "Yes. A project can keep app files in Global or in India. India keeps those files in Mumbai. If India is not open on the server yet, the console says so and the files stay in Global."
  - question: "What does Global storage mean on Vybase?"
    answer: "Global is the default file place. Public files can be copied near readers. Downloads from Global have no egress fee. The project's database still runs in Mumbai."
  - question: "Can I move files between Global and India later?"
    answer: "Yes. Change the place in Storage while the app keeps running. Vybase copies each file, checks the hash, then switches the record. Progress is shown in Storage."
  - question: "Do websites, mail, and backups follow the India file choice?"
    answer: "No. Only the project's app files in Storage follow Global or India. Sites, mail, and backups have their own places."
  - question: "Are India downloads unlimited?"
    answer: "Each account includes 100 GB of India downloads per month. Extra download packs are added only when the owner buys them. Nothing is charged by itself. After the allowance and a short grace, further India downloads pause until the next month or a pack."
---

Vybase Storage already covers public and private buckets, signed URLs, image resizing, and resumable uploads. That guide is [Vybase Hosting, R2 Storage, Serverless Functions, and Background Queues](https://blog.vybase.in/articles/vybase-hosting-storage-and-edge-functions/). This article covers the newer choice: where a project's **app files** live.

> **Direct answer:** In Console → Storage, a project can keep app files in **Global** or **India**. Global is the lower-cost place, copies public files near readers, and has no download fee. India keeps those files in Mumbai. If India is not open yet, Vybase says so and leaves the files in Global. Say files are in India only when Storage or the console says they are.

![Overview: Global; India; Move; Not included](https://blog.vybase.in/images/articles/vybase-storage-global-and-india-overview.png)

## Why a file region matters for an Indian app

An app used in India often stores invoices, KYC scans, student work, or customer photos. Some teams want those objects kept in India. Others want the lowest storage price and a CDN copy near each reader. Vybase asks once, shows the same facts for both places, and lets the project move later while the app stays up.

The database is a separate choice. The database runs in Mumbai. Hyderabad, Delhi, and Lucknow can be requested; until a city is open, the console says where the data is now. Nothing moves by itself.

## Global and India, side by side

| Fact | Global | India |
| --- | --- | --- |
| What it stores | The project's Storage files | The project's Storage files |
| Where the bytes are kept | The main object store | Mumbai, when the India store is open |
| Public files | May be cached near readers for up to an hour | Not kept on the shared CDN (`no-store`) |
| Download fee | No egress fee | 100 GB free per account per month, then optional packs |
| Move later | Yes, while the app runs | Yes, while the app runs |
| Sites, mail, backups | Own places | Own places |

Global app files of 128 KB or more that nobody opened for 60 days can move to a cheaper store once that store is configured. A file comes back when it is opened. Files that must stay in India never go to that cheaper store.

## How to choose or change the place

When you create a project, Vybase asks for a name and a file place. Existing projects can change the place in Storage. The app keeps running. Each file records where it is. A move copies the object, compares the hash, updates the record, and then removes the old copy. Storage shows how many files are left.

If India is not set up on the server, choosing India is noted and the files stay in Global. When India opens, the project owner is asked. Vybase does not move files until that choice is confirmed, and it does not label Global files as India files.

MCP and the console can set the place with `set_data_place`. The public file docs are at [Object storage and private files](https://docs.vybase.in/files/). Capacity for the account is on [Vybase pricing](https://vybase.in/pricing/): Free 5 GB, Launch 10 GB, Pro 25 GB, Studio 100 GB.

## What stays the same in both regions

Buckets, rules, signed URLs, and SDKs do not change with the region.

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME", {
  projectId: "prj_REPLACE_ME",
});

await zyv.storage.from("invoices").upload(user.id + "/bill.pdf", file, {
  upsert: true,
});

const { data: signed } = await zyv.storage
  .from("invoices")
  .createSignedUrl(user.id + "/bill.pdf", 3600);
```

Use a private bucket for invoices and identity documents. Public image URLs can still resize images. India public files are not stored in the shared CDN cache, so a deleted India file does not linger at the CDN.

Large files still upload in resumable chunks above 6 MB. S3-compatible access still uses `https://api.vybase.in/storage/v1/s3` with region `auto`. The S3 region name is the API setting, not the Global or India file place.

## India download allowance

India downloads are counted because that store is billed differently from Global. Each account includes 100 GB of India downloads per month. Storage shows the month's usage. At 80 percent and at the limit, Vybase emails the owner. A further 10 GB can still go out. After that, India downloads pause with `download_limit` until the next month or until the owner adds a pack. Files stay stored. Uploads and Global files continue. A pack is added only by the owner's click. Current pack size and price are shown in the Console when you add downloads.

## Drive is not project Storage

[Vybase Drive](https://drive.vybase.in) is personal file storage for a person, with 5 GB free. Project Storage is for the files an app uploads. Keep user invoices in a project bucket. Keep your own documents in Drive. The suite addresses are in [Vybase Drive, Mail, Workspace, and Connect](https://blog.vybase.in/articles/vybase-drive-mail-workspace-connect/).

## A practical choice

- Choose **Global** when readers are spread out, public images should be cached near them, and download cost should stay at zero.
- Choose **India** when the project's app files should stay in Mumbai, and you accept the India download allowance.
- Leave the choice until Storage shows India as open if the console says India is not available yet.

Then keep using the same buckets and rules from the [storage documentation](https://docs.vybase.in/files/).

— Hamza Ali · Founder & CEO, Zyvraon Terminals Pvt Ltd

## Frequently asked questions

### Does Vybase Storage have an India region?

Yes. A project can keep app files in Global or in India. India keeps those files in Mumbai. If India is not open on the server yet, the console says so and the files stay in Global.

### What does Global storage mean on Vybase?

Global is the default file place. Public files can be copied near readers. Downloads from Global have no egress fee. The project's database still runs in Mumbai.

### Can I move files between Global and India later?

Yes. Change the place in Storage while the app keeps running. Vybase copies each file, checks the hash, then switches the record. Progress is shown in Storage.

### Do websites, mail, and backups follow the India file choice?

No. Only the project's app files in Storage follow Global or India. Sites, mail, and backups have their own places.

### Are India downloads unlimited?

Each account includes 100 GB of India downloads per month. Extra download packs are added only when the owner buys them. Nothing is charged by itself. After the allowance and a short grace, further India downloads pause until the next month or a pack.
