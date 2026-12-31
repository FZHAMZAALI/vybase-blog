---
title: "Vybase Drive, Mail, Workspace and Connect Explained"
description: "What each Vybase app is for, what you get free, and where to open it. One Vybase Account signs you in to all of them."
pubDate: 2027-01-01T06:30:00Z
category: Guides
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-drive-mail-workspace-connect-cover.png
coverAlt: "Vybase Drive, Mail, Workspace and Connect Explained"
points:
  - "Drive keeps your files, Mail reads and sends, Workspace makes mailboxes, and Connect hosts a site on your own server."
  - "Each has its own address, and one Vybase Account opens all of them."
  - "Drive, Photos and your free mailboxes share 15 GB on every plan."
faq:
  - q: "How much space is free in Vybase Drive?"
    a: "15 GB for each account, shared with Vybase Photos and your free mailboxes. The files of apps you build are counted separately."
  - q: "What is the difference between Vybase Mail and Vybase Workspace?"
    a: "In Workspace you make mailboxes, add your domain and invite teammates. In Mail you read and send."
  - q: "How many free email addresses do I get?"
    a: "Each verified account can make two free mailboxes at inbox.vybase.in. They need no domain and no DNS changes."
  - q: "Can I use Vybase Mail in another mail app?"
    a: "Not today. Vybase Mail has no IMAP or SMTP for other mail apps. Open it at mail.vybase.in."
  - q: "What does Vybase Connect cost?"
    a: "The Connect tool is free under the MIT licence. You pay for your own server and network."
---

Vybase has four apps next to its developer console. **Drive** keeps your files, **Mail** is where you read and send, **Workspace** is where you make mailboxes and invite your team, and **Connect** puts a finished website on your own Linux server. Each has its own address, and one [Vybase Account](https://blog.vybase.in/articles/vybase-account-and-sign-in/) opens all of them.

![Overview: Drive; Mail; Workspace; Connect](https://blog.vybase.in/images/articles/vybase-drive-mail-workspace-connect-overview.png)

## Which address opens what?

| App | Address | What it is for |
| --- | --- | --- |
| Drive | [drive.vybase.in](https://drive.vybase.in) | Your own files, and sharing them |
| Mail | [mail.vybase.in](https://mail.vybase.in) | Reading and sending |
| Workspace | [workspace.vybase.in](https://workspace.vybase.in) | Mailboxes, your domain, teammates |
| Connect | [connect.vybase.in](https://connect.vybase.in) | A website on your own Linux server |

The console stays at [console.vybase.in](https://console.vybase.in). An old link such as `console.vybase.in/drive` takes you to the new address.

## What can Vybase Drive do?

Drive is for your own files. You get 15 GB, shared with Vybase Photos and your free mailboxes. One file can be up to 150 GB if you have the room. More room costs ₹75 a month for 50 GB, and you can choose any amount up to 2,048 GB.

- **Uploads go on.** After a lost connection, an upload continues where it stopped.
- **Search inside files.** Drive finds names, and words in some PDFs and text files.
- **Older versions.** They are kept for 30 days, up to 100 for each file. You can keep up to 50 of them forever.
- **Trash.** You can bring a deleted file back for 30 days.
- **Sharing.** A person can view or edit, with an end date if you like. A link can have a password, an end date and no downloads.
- **Request files.** Others put files into your folder without seeing what is in it.

Word and Excel files are downloaded, not edited in Drive. Files that your app stores for its users belong in [project storage](https://blog.vybase.in/articles/vybase-storage-global-and-india/), not here. The [Drive guide](https://docs.vybase.in/drive/) has all limits.

## How do you get a free mailbox?

1. Open [Workspace](https://workspace.vybase.in) and sign in.
2. Verify your account's email address or phone.
3. Choose **Create mailbox**, type the part before the `@` and pick `@inbox.vybase.in`.
4. Open [Mail](https://mail.vybase.in) and wait until the note about delivery is gone. Then share the address.

Each verified account can make two. A new free account can send 100 messages a day in its first week, and 500 a day after that. Receiving has no such limit.

Mail groups messages into conversations and has labels, rules, snooze and automatic replies. You can take a message back for 10 seconds after sending, or schedule it for later. Search understands words such as `from:`, `has:attachment` and `is:unread`. Pictures that track whether you opened a mail stay hidden until you allow them.

## Can your team use its own domain?

Yes. Add the domain under **Email → Domains** in a project, then add it in Workspace and make the mailboxes. Keep your old mail settings (the MX records) until receiving on the new side is open and tested, because they move the mail of the whole domain.

| Plan | Mailboxes on your own domain | Mail sent in a day |
| --- | ---: | ---: |
| Free | 2 | 500 |
| Launch | 5 | 500 |
| Pro | 20 | 1,000 |
| Studio | 50 | 2,000 |

Up to five people can share a mailbox. They can read it, or read and answer. They see the whole inbox, sign-in codes too, so share an address like `support@` and never your personal one. The [Mail guide](https://docs.vybase.in/mail/) explains every step.

## What is Vybase Connect?

Connect puts a finished static website on a Linux server that you control. You need Node.js 22 or newer and a build of up to 100 MiB with an `index.html`. Download the tool from [Connect](https://connect.vybase.in), then run:

```bash
tar -xzf vybase-connect.tgz
node vybase-connect/cli.mjs init ./state
node vybase-connect/cli.mjs deploy ./state ./dist
node vybase-connect/cli.mjs serve ./state
```

For a single-page app, add `--spa` to the last command. HTTPS and the start after a reboot are up to you.

If you like, pair the server with a one-time code. Connect then shows how it is doing and mails you when it has been silent for five minutes. You can pair up to ten servers, and the website keeps running when you unpair one. Read more in the [Connect guide](https://docs.vybase.in/connect/).

## Where should you start?

Start with Drive if you only need a place for files, and with Workspace if you want an address. Building an app? Go to the [console](https://console.vybase.in) and read [Introducing Vybase](https://blog.vybase.in/articles/introducing-vybase/) first.

— Hamza Ali · Founder & CEO, Vybase Platforms
