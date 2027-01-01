---
title: "Vybase Account: One Sign-In for Every Vybase Product"
description: "What you can do at id.vybase.in: sign in, add a passkey, check your devices, change your picture and download your data."
pubDate: 2027-01-01T06:20:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-account-and-sign-in-cover.png
coverAlt: "Vybase Account: One Sign-In for Every Vybase Product"
points:
  - "One free Vybase Account opens Mail, Drive, Pay, Workspace, Connect and the console."
  - "Its own page is id.vybase.in. There you change your picture, check your devices and make the account safer."
  - "The people who sign in to an app you built are separate. They belong to your project."
faq:
  - q: "Where is my Vybase Account page?"
    a: "At id.vybase.in. The console, where you build apps, is a separate place at console.vybase.in. The same account opens both."
  - q: "How can I sign in?"
    a: "With your email address, with Google or with a passkey, which is your fingerprint, your face or your phone's screen lock."
  - q: "Is a Vybase Account the same as a user of my app?"
    a: "No. Your Vybase Account is yours. The people who sign in to your app belong to your project, even if they press Continue with Vybase."
  - q: "What do I do if I see a device I don't know?"
    a: "Open Security & sign-in, sign that device out and change your password. Changing the password signs out your other devices."
  - q: "Can I download or delete my account?"
    a: "Yes. Both are on the Data & privacy page of your account."
---

A Vybase Account is the one account that opens Vybase Mail, Drive, Pay, Workspace, Connect and the developer console. It is free, and its own page is [id.vybase.in](https://id.vybase.in). There you change your name and picture, see where you are signed in, add a passkey, and download or delete your data.

![Overview: Home; Security; Apps; Data](https://blog.vybase.in/images/articles/vybase-account-and-sign-in-overview.png)

## Which account is which?

There are two kinds, and they never mix.

| | Where it lives | What it is for |
| --- | --- | --- |
| Your Vybase Account | [id.vybase.in](https://id.vybase.in) | Your own Mail, Drive, Pay, Workspace, Connect and console |
| A user of your app | Your Vybase project | People who sign in to the app you built |

How to add sign-in to your own app is in the [authentication article](https://blog.vybase.in/articles/vybase-authentication-and-security/).

## How do you sign in?

Type your email address, press **Continue with Google**, or use a passkey. A passkey is your fingerprint, your face or your phone's screen lock, so there is no password to type or to steal.

Every password box has a button that shows what you typed. The page also has a Hindi version and a dark mode.

## What is on the account page?

| Page | What you find there |
| --- | --- |
| Home | Your picture, your apps, your devices and what would make the account safer |
| Personal info | The name and picture people see, and how we can reach you |
| Security & sign-in | Password, passkeys, two-step sign-in, recovery email, devices and the last 20 events |
| Apps | Vybase products, and other sites where you used Continue with Vybase |
| Storage | How much room your files, photos and mail take |
| Data & privacy | Download your data or delete the account |

You can choose a photo of any size as your picture. We make a small one from it, and it shows in Mail, Drive, Pay and the console. Without a picture, your initials are shown.

Drive, Photos and your free mailboxes share 15 GB on every plan. The [storage page in the docs](https://docs.vybase.in/shared-space/) shows how that is counted.

## How do you make the account safer?

1. Add a recovery email, so you can get back in if you forget your password.
2. Add a passkey or two-step sign-in. Then a stolen password alone doesn't open the account.
3. Look through your devices and sign out those you don't use.

Home shows which of these is still missing. When you change your password, your other devices are signed out. A page that is already open on a signed-out device can stay open for up to an hour.

## Can people use it to sign in to your app?

Yes. Turn on **Continue with Vybase** under **Authentication → Sign-in methods** in your project, add your app's address under **URL configuration**, and call it:

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME");

await zyv.auth.signInWithOAuth({
  provider: "vybase",
  redirectTo: location.origin + "/",
});
```

Your app gets the person's name, email address and picture, never the password. Any other app can use the same account through OpenID Connect. Both ways are in the guide to [Vybase ID and OIDC](https://docs.vybase.in/account-sign-in/).

## What happens to your data?

You can download it as one file or delete the account yourself, on the **Data & privacy** page. The download has your account, sign-ins, projects, access tokens and connected AI apps. The data of each project downloads from that project's settings. We don't sell your data, and there are no ads.

New here? Create the account at [id.vybase.in](https://id.vybase.in), then see what it opens in [Vybase Drive, Mail, Workspace and Connect](https://blog.vybase.in/articles/vybase-drive-mail-workspace-connect/).

— Hamza Ali · Founder & CEO, Vybase Platforms
