---
title: "Zyvraon is now Vybase Platforms"
description: "Everything we make has one name now: Vybase. What changes, what stays the same, and why nobody has to do anything."
pubDate: 2026-12-31T06:00:00Z
category: News
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: true
cover: /images/articles/zyvraon-is-now-vybase-platforms-cover.png
coverAlt: "Zyvraon is now Vybase Platforms"
points:
  - "Zyvraon Terminals is now called Vybase Platforms. It is the same team with the same products."
  - "The Zyvraon Account is the Vybase Account, and the Zyvraon App Store is the Vybase App Store."
  - "Accounts, passwords, apps, links and API keys go on working. Nobody has to do anything."
faq:
  - q: "What is Vybase Platforms?"
    a: "Vybase Platforms is the new name of Zyvraon Terminals, the team from Gorakhpur, India, that makes Vybase, Vybase Pay, Vybase Mail, Vybase Drive and Hamza Music."
  - q: "Do I need a new account?"
    a: "No. Your Zyvraon Account is now called Vybase Account. The email address, password, passkeys and everything in it are the same."
  - q: "Do apps with a Continue with Zyvraon button have to change something?"
    a: "No. The button says Continue with Vybase by itself where it is drawn by Vybase. In code the provider is still called zyvraon, and vybase is accepted, too."
  - q: "Is Vybase a product of Zyvraon?"
    a: "It was. Since 31 December 2026 the maker is called Vybase Platforms, and Zyvraon is only its former name."
  - q: "Who founded Vybase?"
    a: "Hamza Ali (@fzhamzaali), in Gorakhpur, Uttar Pradesh, India."
---

From today, Zyvraon Terminals is called **Vybase Platforms**. What you use is simply called **Vybase**.

## Why we changed it

We had two names. People built their apps on Vybase, but signed in with a Zyvraon Account, and read "Zyvraon Terminals" at the bottom of the page. It looked like two different companies. A name that has to be explained isn't doing its work.

We already called all of it Vybase among ourselves. Now the name says so, too.

## What has a new name

| Before | Now |
| --- | --- |
| Zyvraon Terminals | Vybase Platforms |
| Zyvraon Account | Vybase Account |
| Continue with Zyvraon | Continue with Vybase |
| Zyvraon App Store | Vybase App Store |

Vybase, Vybase Pay, Vybase Mail, Vybase Drive and Hamza Music keep their names.

You'll see "Vybase Platforms" only where a maker has to be named: at the foot of a page, in the terms and on receipts. Everywhere else it is Vybase.

## What stays the same

- **Your account.** The same email address, password, passkeys and two-step sign-in.
- **Your projects and data.** Nothing was moved or copied.
- **Your keys and code.** In the API the sign-in provider is still called `zyvraon`. `vybase` is accepted as well:

```js
await zyv.auth.signInWithOAuth({ provider: "vybase" });
```

- **Your links.** Addresses that worked yesterday work today.
- **The people.** It is still us, in Gorakhpur, and [support@vybase.in](mailto:support@vybase.in) still reaches us.

## If you still see the old name

Apps you installed earlier show it until their next update. Older posts and pages may also mention Zyvraon. If a mail or a page asks you to "move your account" because of this change, it isn't from us: there is nothing to move.

Questions? Write to [support@vybase.in](mailto:support@vybase.in).

— Hamza Ali · Founder & CEO, Vybase Platforms
