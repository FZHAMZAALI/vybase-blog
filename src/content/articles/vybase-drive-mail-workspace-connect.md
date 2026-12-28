---
title: "Vybase Drive, Mail, Workspace, and Connect: One Suite, Four Product Addresses"
description: "Vybase Drive, Mail, Workspace, and Connect now run on their own addresses. Older console links redirect, and one Zyvraon Terminals Pvt Ltd account opens the suite."
pubDate: 2026-12-28T16:10:00Z
category: News
author: Hamza Ali
authorRole: "Founder & CEO, Zyvraon Terminals Pvt Ltd"
featured: false
cover: /images/articles/vybase-drive-mail-workspace-connect-cover.png
coverAlt: "Vybase Drive, Mail, Workspace, and Connect on their own addresses"
faq:
  - question: "What are the dedicated Vybase product addresses?"
    answer: "Drive is at drive.vybase.in, Mail at mail.vybase.in, Workspace at workspace.vybase.in, and Connect at connect.vybase.in. Pay is at pay.vybase.in. The developer console stays at console.vybase.in. The personal account is at id.vybase.in."
  - question: "Do old Vybase Drive, Mail, Workspace, and Connect links still work?"
    answer: "Yes. Links that used the console host for these products redirect to the product's own address, including the path, query, and hash."
  - question: "What is Vybase Drive?"
    answer: "Vybase Drive is personal file storage at drive.vybase.in, with 5 GB free on a Zyvraon Terminals Pvt Ltd account. It is for a person's own files. An app's files belong in Vybase Storage."
  - question: "What is the difference between Vybase Mail and Vybase Workspace?"
    answer: "Workspace is where you create mailboxes, add a domain, and invite teammates. Mail is where you read and send. A verified account can create two free mailboxes at inbox.vybase.in."
  - question: "What is Vybase Connect?"
    answer: "Vybase Connect is a free MIT-licensed CLI that serves a static site on your own Linux server. You can pair the server to see its status in Vybase. The site keeps running if you disconnect monitoring."
---

Vybase now runs as a suite of products under Zyvraon Terminals Pvt Ltd. Drive, Mail, Workspace, and Connect each have a clean address. Older links that pointed at the console still open the right product.

> **Direct answer:** Open Drive at [drive.vybase.in](https://drive.vybase.in), Mail at [mail.vybase.in](https://mail.vybase.in), Workspace at [workspace.vybase.in](https://workspace.vybase.in), and Connect at [connect.vybase.in](https://connect.vybase.in). One Zyvraon Terminals Pvt Ltd account signs you in. The developer console stays at [console.vybase.in](https://console.vybase.in).

![Overview: Drive; Mail; Workspace; Connect](https://blog.vybase.in/images/articles/vybase-drive-mail-workspace-connect-overview.png)

## Why the products have their own addresses

A backend console and a mailbox are different jobs. Putting Drive, Mail, Workspace, and Connect on their own hosts makes each product easier to bookmark, share, and recognise. Invitation emails now carry the product address. A Drive share link opens Drive. A Workspace invite opens Workspace. A Connect offline alert opens Connect.

| Product | Address | Job |
| --- | --- | --- |
| Drive | [drive.vybase.in](https://drive.vybase.in) | A person's files, sharing, and previews |
| Mail | [mail.vybase.in](https://mail.vybase.in) | Read and send from Vybase mailboxes |
| Workspace | [workspace.vybase.in](https://workspace.vybase.in) | Create mailboxes, domains, and team access |
| Connect | [connect.vybase.in](https://connect.vybase.in) | Host a static site on your own Linux server |
| Pay | [pay.vybase.in](https://pay.vybase.in) | Shop payments, covered in the [Vybase Pay guide](https://blog.vybase.in/articles/vybase-pay-upi-card-payments/) |
| Console | [console.vybase.in](https://console.vybase.in) | Projects, keys, database, storage, hosting |
| Account | [id.vybase.in](https://id.vybase.in) | The person's account for every product |

The suite switcher in each product moves you between Mail, Drive, Pay, Workspace, Connect, and the Console without a second login.

## Vybase Drive

Drive is for a person's own files. Each Zyvraon Terminals Pvt Ltd account includes 5 GB free. An app's uploads still belong in [Vybase Storage](https://docs.vybase.in/files/).

Drive includes folders, uploads that continue after a lost connection, search in names and inside PDFs and text files, and previews for pictures, video, sound, PDF, text, and CSV. A folder can download as one zip. Older versions and trash stay for 30 days. Stars and keyboard shortcuts are included.

Share with a person as view or edit, with an optional end date. A link can have a password, an end date, downloads turned off, or "request files", where others can add files without seeing what is already there. Mail attachments can be saved to Drive. Access tokens and connected AI apps cannot open anyone's Drive or Mail. Word and Excel files download; they are not edited in Drive.

## Vybase Mail and Workspace

Workspace is the setup surface. Sign in, verify email or phone, and create a mailbox. A verified account can create two free addresses at `inbox.vybase.in`. No DNS change is needed for those addresses. Open Mail and wait until the delivery note disappears before you share the address.

For a custom domain, verify the domain in a project's Email service, add it in Workspace, create the mailboxes, and only then change MX records. Keep the old MX records until receiving and sending both work. The current mailbox limits are on the [Mail documentation](https://docs.vybase.in/mail/) and in the earlier [email and Mail article](https://blog.vybase.in/articles/vybase-mail-push-remote-config-and-calls/).

Mail is the reading surface: conversations, labels, filters, snooze, drafts, undo send, scheduled send, and search operators such as `from:`, `subject:`, `has:attachment`, and `is:unread`. Remote images stay hidden until the reader allows them. A mailbox can be exported as `.mbox`. IMAP and SMTP for other mail apps are not available.

Up to five people can share a mailbox. They sign in with their own account. Shared members see Inbox text, including sign-in codes, so share `support@` rather than a personal mailbox.

## Vybase Connect

Connect is for a static site on a Linux server you control. The CLI is free under the MIT licence. You pay for the server, network, and HTTPS endpoint.

Use Node.js 22 or later, put a finished build with `index.html` in `dist`, and keep the state directory outside the public folder. The build limit is 100 MiB. Single-page apps use `--spa`. Pairing is optional: a one-time code lets Vybase show server status and email you if the monitor goes quiet. Disconnecting monitoring leaves the site running.

```bash
tar -xzf vybase-connect.tgz
node vybase-connect/cli.mjs init ./state
node vybase-connect/cli.mjs deploy ./state ./dist
node vybase-connect/cli.mjs serve ./state
```

Connect serves static files. Dynamic APIs and databases stay on a separate service, such as a Vybase project. Read the [Connect documentation](https://docs.vybase.in/connect/) and the [Connect product page](https://vybase.in/connect/).

## How the suite fits a small Indian team

A founder can keep the app on Vybase hosting, store user uploads in project Storage, keep personal files in Drive, give `hello@` and `support@` to the team through Workspace and Mail, take payments with Pay, and still run a brochure site on a Linux box with Connect. The account page at [id.vybase.in](https://id.vybase.in) shows the same name and picture in each product. That account work is covered in [Vybase Account and sign-in](https://blog.vybase.in/articles/vybase-account-and-sign-in/).

Workspace setup is also on the [Workspace product page](https://vybase.in/workspace/) and the [Workspace documentation](https://docs.vybase.in/workspace/).

— Hamza Ali · Founder & CEO, Zyvraon Terminals Pvt Ltd

## Frequently asked questions

### What are the dedicated Vybase product addresses?

Drive is at drive.vybase.in, Mail at mail.vybase.in, Workspace at workspace.vybase.in, and Connect at connect.vybase.in. Pay is at pay.vybase.in. The developer console stays at console.vybase.in. The personal account is at id.vybase.in.

### Do old Vybase Drive, Mail, Workspace, and Connect links still work?

Yes. Links that used the console host for these products redirect to the product's own address, including the path, query, and hash.

### What is Vybase Drive?

Vybase Drive is personal file storage at drive.vybase.in, with 5 GB free on a Zyvraon Terminals Pvt Ltd account. It is for a person's own files. An app's files belong in Vybase Storage.

### What is the difference between Vybase Mail and Vybase Workspace?

Workspace is where you create mailboxes, add a domain, and invite teammates. Mail is where you read and send. A verified account can create two free mailboxes at inbox.vybase.in.

### What is Vybase Connect?

Vybase Connect is a free MIT-licensed CLI that serves a static site on your own Linux server. You can pair the server to see its status in Vybase. The site keeps running if you disconnect monitoring.
