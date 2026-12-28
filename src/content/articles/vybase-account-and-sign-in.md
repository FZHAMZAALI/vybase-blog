---
title: "Vybase Account and Sign-In: One Page for Password, Passkeys, Devices, and Profile"
description: "The Vybase Account page at id.vybase.in covers sign-in, password visibility, email carry-over to sign-up, profile pictures of any size, media that fits the screen, and admin account deletion."
pubDate: 2026-12-28T16:20:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Zyvraon Terminals Pvt Ltd"
featured: false
cover: /images/articles/vybase-account-and-sign-in-cover.png
coverAlt: "Vybase Account — sign-in, security, and profile"
faq:
  - question: "Where is the Vybase Account page?"
    answer: "The personal account lives at id.vybase.in. It is separate from the developer console at console.vybase.in. One Zyvraon Terminals Pvt Ltd account opens Mail, Drive, Pay, Workspace, Connect, and the console."
  - question: "What can I manage on the Vybase Account page?"
    answer: "Home, personal info, security and sign-in, apps, storage, and data and privacy. You can change your name, picture, and phone number, review devices, set a password, add a passkey or two-step sign-in, and export or delete your data."
  - question: "Does Vybase sign-in show the password?"
    answer: "Yes. Password fields include a visibility control so you can check what you typed. If sign-in finds no account for that email, the page says so and can carry the email to sign-up."
  - question: "Can I upload a large profile picture?"
    answer: "Yes. Account picture upload accepts a photo of any size. Vybase prepares a smaller picture for the account, and the same picture appears in Mail, Drive, Pay, and the console."
  - question: "Can an admin delete a Vybase account?"
    answer: "The Vybase owner can delete accounts from the admin console. Admin accounts cannot be selected. The word DELETE must be typed. Accounts with a custom domain, app users, real payments, or many files are marked Look first."
---

The Vybase Account page is the person's own home for every product. It lives at [id.vybase.in](https://id.vybase.in), apart from the developer console. Sign-in was reviewed across the account methods, password fields gained a visibility control, and a missing account can carry the typed email into sign-up.

> **Direct answer:** Open [id.vybase.in](https://id.vybase.in) to manage the Zyvraon Terminals Pvt Ltd account used by Vybase Mail, Drive, Pay, Workspace, Connect, and the console. Developers still create projects at [console.vybase.in](https://console.vybase.in). App users of a project you build are a separate identity, documented in [Vybase Auth](https://blog.vybase.in/articles/vybase-authentication-and-security/).

![Overview: Home; Security; Apps; Data](https://blog.vybase.in/images/articles/vybase-account-and-sign-in-overview.png)

## Two kinds of identity

| Identity | Where it lives | Used for |
| --- | --- | --- |
| Zyvraon Terminals Pvt Ltd Account | [id.vybase.in](https://id.vybase.in) | Your Mail, Drive, Pay, Workspace, Connect, and console |
| App user | Your Vybase project | People who sign in to the app you built |

Never put a developer access token in a browser or mobile app. Project keys and user tokens are explained in [Keys and the authentication guide](https://docs.vybase.in/auth/). Continue with Zyvraon Terminals Pvt Ltd, and the OpenID Connect endpoints, are on [Vybase ID and OIDC](https://docs.vybase.in/account-sign-in/).

## What the Account page contains

The account surface answers one question per page.

| Page | Question it answers |
| --- | --- |
| Home | Who am I, and is the account safe? |
| Personal info | What name, picture, email, and phone are on the account? |
| Security & sign-in | How do I get in, which devices are signed in, and what happened lately? |
| Apps | Which Vybase products and third-party apps use this account? |
| Storage | How much room does Drive, Mail, and the rest of the account use? |
| Data & privacy | Can I export my data or delete the account? |

Home shows a short safety list: add a recovery email if none is set, add a passkey or a second step, and sign out devices not seen for four weeks. Storage is split by product, so a full Drive does not stop mail. Apps lists Mail, Drive, Pay, Workspace, Connect, and the Console, plus other sites where you used Continue with Zyvraon Terminals Pvt Ltd.

## Sign-in review

Sign-in was reviewed across the account methods: password, Google, GitHub, email code, phone code, passkey, email link, and recovery. The sign-in page now says when there may be no account for that email, and it can take the email along to sign-up so the person does not type it twice.

Every password box has a visibility control. You can check the password before you submit. After a password change, other devices are signed out.

Passkeys, two-step sign-in, and recovery email stay on the Security page. A passkey or authenticator app means a stolen password alone does not open the account. Vybase mails you when someone signs in on a new device.

This account sign-in is separate from the sign-in methods you enable for your own app's users. Those methods, including WhatsApp OTP and zero-setup Google, are in the [authentication article](https://blog.vybase.in/articles/vybase-authentication-and-security/).

## Profile pictures and media

You can upload a profile picture of any size. The account prepares a smaller picture and uses it everywhere the account appears: Mail, Drive, Photos, Pay, and the console. If there is no picture, initials are shown.

Pictures and films in the product surfaces were fixed so they fit the screen. Drive already previews pictures, video, sound, PDF, text, and CSV. The same account picture is what people see when you share a file or write from a mailbox.

## Devices, activity, and data

Security lists signed-in devices. If you do not recognise one, sign it out and change the password. Signing out a device signs out every Vybase app in that browser or on that phone. An open page can stay open for up to an hour. Sign out everywhere ends every session, including the current one.

The activity list shows the last 20 account events, such as a sign-in, a failed password, a new passkey, or a password change. Data & privacy is where you export your data or delete the account. Vybase does not sell account data and shows no ads.

## Admin account management

The admin console can delete accounts. Only the Vybase owner can use that action. Admin accounts cannot be selected. Each row shows what leaves with the account, and the word `DELETE` must be typed. Accounts with their own domain, app users, real payments, or many files are marked **Look first** and are never ticked together with the rest. Projects can be kept; they move to the owner's account.

This is an operator control. A person who wants to leave can still delete their own account from Account → Data & privacy.

## Practical order for a new account

1. Create or sign in at [id.vybase.in](https://id.vybase.in).
2. Add a recovery email, then a passkey or two-step sign-in.
3. Set the name and picture the suite should show.
4. Open [Workspace](https://workspace.vybase.in) or [Drive](https://drive.vybase.in) from the Apps page.
5. If you are building an app, open the [Console](https://console.vybase.in) with the same account.

The suite addresses are listed in [Vybase Drive, Mail, Workspace, and Connect](https://blog.vybase.in/articles/vybase-drive-mail-workspace-connect/). Payment shops use the same account at [pay.vybase.in](https://pay.vybase.in).

— Hamza Ali · Founder & CEO, Zyvraon Terminals Pvt Ltd

## Frequently asked questions

### Where is the Vybase Account page?

The personal account lives at id.vybase.in. It is separate from the developer console at console.vybase.in. One Zyvraon Terminals Pvt Ltd account opens Mail, Drive, Pay, Workspace, Connect, and the console.

### What can I manage on the Vybase Account page?

Home, personal info, security and sign-in, apps, storage, and data and privacy. You can change your name, picture, and phone number, review devices, set a password, add a passkey or two-step sign-in, and export or delete your data.

### Does Vybase sign-in show the password?

Yes. Password fields include a visibility control so you can check what you typed. If sign-in finds no account for that email, the page says so and can carry the email to sign-up.

### Can I upload a large profile picture?

Yes. Account picture upload accepts a photo of any size. Vybase prepares a smaller picture for the account, and the same picture appears in Mail, Drive, Pay, and the console.

### Can an admin delete a Vybase account?

The Vybase owner can delete accounts from the admin console. Admin accounts cannot be selected. The word DELETE must be typed. Accounts with a custom domain, app users, real payments, or many files are marked Look first.
