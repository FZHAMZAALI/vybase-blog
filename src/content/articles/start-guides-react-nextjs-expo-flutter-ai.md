---
title: "Vybase Start Guides: React, Next.js, Expo, Flutter, AI Tools"
description: "New step-by-step guides add Vybase sign-in and private data to React, Next.js, Expo and Flutter apps, or connect the AI tool you already use."
pubDate: 2027-01-01T06:30:00Z
category: Guides
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/start-guides-react-nextjs-expo-flutter-ai-cover.png
coverAlt: "Vybase Start Guides: React, Next.js, Expo, Flutter, AI Tools"
points:
  - "Each app guide goes from an empty folder to an app where people sign in."
  - "On the web the browser keeps the session. On a phone you give the SDK a place to keep it."
  - "Every AI tool uses the same address, https://api.vybase.in/mcp, and you can take its access back."
faq:
  - q: "Which guide should I start with?"
    a: "The one for the framework you already know. If you don't write code yourself, start with the guide for AI tools."
  - q: "How do I install the JavaScript SDK?"
    a: "Run npm install https://docs.vybase.in/downloads/vybase-js.tgz in your project. In your code you import it from @vybase/js."
  - q: "Can I put the publishable key in my app?"
    a: "Yes. It starts with pk_ and is made for browsers and phones. A key that starts with sk_ is secret and belongs only on a server."
  - q: "Why does my phone not reach localhost?"
    a: "On a phone, localhost is the phone itself and not your computer. Use your online project while you develop."
  - q: "Can an AI tool see my password?"
    a: "No. You sign in on Vybase's own page and press Allow. The tool gets its own access, which you can take back under Account, then AI apps."
---

The Vybase docs now have a start guide for React, Next.js, React Native with Expo, and Flutter, and one for AI tools such as Claude, ChatGPT and Cursor. Each app guide goes from an empty folder to an app where people sign in. The guide for AI tools connects the tool you already use to your own projects.

![The guide Start with React and Vite in the Vybase docs, with the steps to prepare a project and the first terminal commands.](https://blog.vybase.in/images/articles/start-guide-react-docs.png)

*The React guide on docs.vybase.in on 1 January 2027.*

## Which guide should you pick?

| You build with | Guide | What you have at the end |
| --- | --- | --- |
| React and Vite | [Start with React](https://docs.vybase.in/start-react/) | A notes app where each person sees only their own notes, and the commands to put it online |
| Next.js | [Start with Next.js](https://docs.vybase.in/start-nextjs/) | Sign-in on the page, and a route on your server that checks who is asking |
| React Native and Expo | [Start with Expo](https://docs.vybase.in/start-react-native/) | A phone app with private notes that keeps people signed in |
| Flutter | [Start with Flutter](https://docs.vybase.in/start-flutter/) | The same in Dart, with the session in the phone's secure storage |
| An AI tool | [Build with an AI tool](https://docs.vybase.in/ai-tools/) | Your tool connected to your projects, and a prompt for a whole app |

## What do you need first?

A project, one setting, one collection and one key. For the three notes apps that is:

1. Create a project in the [Console](https://console.vybase.in). Under **Authentication → Sign-in methods** turn on email and password.
2. Under **Database** create the collection `notes`. Choose **owner** for reading and writing.
3. Copy the publishable key. It starts with `pk_`.

The word **owner** does most of the work. It means a signed-in person can read and write only what belongs to them. You don't write that check in your app, so you can't forget it there. What each plan includes is on the [price page](https://vybase.in/pricing/).

## How do you start with React?

With three commands:

```bash
npm create vite@latest my-notes -- --template react-ts
cd my-notes
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

Then one small file makes the client:

```ts
import { createClient } from "@vybase/js";

export const vybase = createClient(
  import.meta.env.VITE_VYBASE_URL,
  import.meta.env.VITE_VYBASE_PUBLISHABLE_KEY,
);
```

Your sign-in button calls `vybase.auth.signInWithHostedPage()`. You don't have to build a password form. `localhost` works without any setting. When the app is online, add its address under **Authentication → URL configuration**, or sign-in returns an error there.

## How does a Next.js server know who is asking?

The page tells it, and the server checks. The browser keeps the session, so your server doesn't see it by itself. The page sends the access token along, and the route checks its signature, its project and its expiry:

```ts
import { createRemoteJWKSet, jwtVerify } from "jose";

const issuer = process.env.NEXT_PUBLIC_VYBASE_URL!;
const keys = createRemoteJWKSet(new URL("/.well-known/jwks.json", issuer));

// token is the part after "Bearer " in the authorization header.
const { payload } = await jwtVerify(token, keys, {
  issuer,
  audience: process.env.VYBASE_PROJECT_ID,
});
const userId = payload.sub;
```

Never trust a user ID that the page sends as plain text. Anybody can write another one.

## What is different on a phone?

The session needs a place to stay. A browser has one. A phone app has to be given one, or people are signed out each time they close it.

With Expo that place is AsyncStorage:

```bash
npx expo install @react-native-async-storage/async-storage
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

With Flutter it is the phone's secure storage:

```bash
flutter pub add vybase --git-url=https://github.com/vybase/vybase-flutter.git
flutter pub add flutter_secure_storage
```

One more difference: the JavaScript SDK returns `{ data, error }` and doesn't throw. The Flutter SDK throws a `VybaseException`, so catch it and show its message.

## How do you connect an AI tool?

You give it one address, sign in with your Vybase Account and press **Allow**. The address is the same for every tool:

```text
https://api.vybase.in/mcp
```

![The guide Build with an AI tool in the Vybase docs, with the connector address and a table of Claude, ChatGPT, code editors and app builders.](https://blog.vybase.in/images/articles/start-guide-ai-tools-docs.png)

In Claude Code it is one command:

```bash
claude mcp add --transport http vybase https://api.vybase.in/mcp
```

There are separate pages for [Claude](https://docs.vybase.in/ai-claude/), [ChatGPT and Codex](https://docs.vybase.in/ai-chatgpt/), [Cursor, VS Code, Gemini CLI and Windsurf](https://docs.vybase.in/ai-editors/), and [Lovable, Bolt, v0 and Replit](https://docs.vybase.in/ai-app-builders/). Menus in these tools change often. The steps were checked against each maker's own documentation on 1 January 2027.

The tool works as you, with your role in each project. What it can do in detail is in [Vybase Remote MCP and AI for Apps](https://blog.vybase.in/articles/vybase-remote-mcp-and-ai-for-apps/).

## How do you know it is safe to publish?

Do these three checks, whoever wrote the code:

1. Sign in as two different test people. Neither may see the other's data.
2. Search the app's code for `sk_`. If a secret key was in it, replace the key in the Console.
3. Open **Security → Hack my app** in the Console. It tries common mistakes against your project.

If you already have an app on another platform, read [Move From Supabase to Vybase, Step by Step](https://blog.vybase.in/articles/move-from-supabase-to-vybase/) instead.

— Hamza Ali · Founder & CEO, Vybase Platforms
