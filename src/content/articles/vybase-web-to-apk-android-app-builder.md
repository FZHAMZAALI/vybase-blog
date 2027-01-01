---
title: "Turn a Web App into a Signed Android APK with Vybase"
description: "Package a Vybase-hosted web app as a signed Android APK and Google Play AAB, with cloud builds, automatic web updates, and store publishing."
pubDate: 2026-12-27T00:23:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-web-to-apk-android-app-builder-cover.png
coverAlt: "From web app to Android APK — Vybase"
updatedDate: 2027-01-01
points:
  - "Any website that is live on Vybase can become a signed Android app, without Android Studio."
  - "You get an APK to install and share, and an AAB for Google Play."
  - "Changes to the website reach the app without a new version."
---

If your web app already works on a phone, you can distribute it as an installable Android app without rewriting it. Vybase builds a signed APK and an Android App Bundle from a site deployed on Vybase Hosting. The build runs in the cloud, so you do not need to install Android Studio, the Android SDK, or Gradle.

This article explains what the builder produces, how to prepare your site, and how to publish and update the result.

## What Vybase builds

Vybase packages your live site as an Android **Trusted Web Activity** (TWA). The app opens full screen with its own launcher icon, name, theme color, and splash screen. Android verifies that the app and the website belong together through a Digital Asset Links file.

This is the same packaging approach used by tools such as Bubblewrap and PWABuilder. It produces a real installable Android package, but the interface is still your web app rendered by the device's browser. It does not convert your JavaScript into native Android views, and Vybase does not build iOS apps this way.

| Good fit | Consider a native or Flutter app instead |
| --- | --- |
| Shops, booking apps, dashboards, content sites, internal tools | Apps that need intensive native graphics |
| Progressive web apps with offline support | Apps that depend on specialized background services or deep device APIs |
| A web product you want to test with Android users quickly | Products where the same release must also ship to iOS from one native codebase |

The site must be deployed on Vybase Hosting. If your web app is currently hosted elsewhere, deploy it to Vybase first.

![Overview: Deploy website; Configure app; Cloud build; Sign and publish](https://blog.vybase.in/images/articles/vybase-web-to-apk-android-app-builder-overview.png)

## 1. Prepare and deploy the web app

Test the site at phone widths before building. Pay attention to navigation, the Android back button, file inputs, and sign-in redirects.

Install the CLI in your project and sign in once. It needs Node.js 22 or later:

```bash
npm install -D https://docs.vybase.in/downloads/vybase-cli.tgz
npx vybase login
```

Then build and deploy:

```bash
npm run build
npx vybase deploy --site chai-shop
```

For a client-side router, enable single-page-app fallback in `vybase.json` in the build output:

```json
{
  "spa": true
}
```

If users sign in, add the exact site URL to your authentication settings. Prefer attaching your custom domain before building the Android app, because the app is associated with the site's hostname.

Vybase generates a web manifest, icons, and a small service worker that displays an offline page. If your site already provides its own manifest, Vybase keeps it. For a more useful offline experience, cache previously read data in your app; Vybase's JavaScript SDK can do this with `offline: true`.

## 2. Configure the Android app

In the [Vybase Console](https://console.vybase.in), open the site and go to **Android app**. Create the app and set:

- **Name:** the full app name, up to 50 characters.
- **Short name:** the label under the launcher icon, up to 12 characters.
- **Icon, theme color, and splash background:** shown in a live phone preview.
- **Package name:** for example, `in.example.chaishop`.
- **Start page, orientation, and offline message:** optional advanced settings.

Choose the package name carefully. It must contain at least two lowercase parts, and it cannot be changed after the app has been uploaded to Google Play, because Play treats a different package name as a different app.

## 3. Build and install

Start the build. The Console shows its progress through queued, building, signing, and ready states, and Vybase sends an email when it finishes. A typical build takes about three minutes; a build that has not finished after 40 minutes is marked as failed.

```text
Console ---> Vybase API
               |-- serves manifest, icons, offline service worker
               |-- serves /.well-known/assetlinks.json
               |
               +--> Cloud build runner
                      |-- Bubblewrap + Gradle
                      |-- returns unsigned APK and AAB
                      v
               Vybase API signs both files
                      |
                      +--> APK for direct installation
                      +--> AAB for Google Play
```

Vybase creates and stores the app's signing key encrypted. The build runner receives only what it needs to build the package and returns unsigned files; signing happens on Vybase's server. Owners and admins can download the signing key as a PKCS#12 file. Store that download securely, because Android updates must be signed with the same identity.

When the build is ready, download the APK or scan the **Install on phone** QR code. The QR installation link is valid for 7 days.

## 4. Publish to a store

**Google Play:** download the AAB and follow the guided steps in the Console. Create the app in Google Play Console, upload the bundle, and paste Google's app-signing fingerprint back into Vybase. Google Play App Signing can re-sign your app, and Android will show a browser bar unless the website's asset links include the fingerprint that actually signed the installed app.

**Vybase App Store:** you can publish directly from Vybase without creating a second account. The listing form is prefilled from your site's metadata and screenshots from the build. Review the description, category, and content rating before publishing.

Google Play has its own review policies. Packaging a site successfully does not guarantee that Play will approve the listing.

## Updates and versioning

The app loads your live website, so deploying a change to Vybase Hosting updates the content users see. You do not need a new Android build for every text or feature change.

Build a new version when you change native packaging details such as the app name, icon, or colors. Vybase increments the Android `versionCode` for each build and signs updates with the same key, allowing users to install the update over the existing app.

| Change | New Android build needed? |
| --- | --- |
| Website content, layout, or JavaScript | No |
| App icon or launcher name | Yes |
| Theme or splash colors | Yes |
| Package name after publishing to Google Play | Not possible; create a separate app |

## Add notifications

Android apps built by Vybase support Vybase web push notifications. Install the JavaScript SDK in your web app:

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

Then ask for permission from a user action:

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME");

document.querySelector("#enable-alerts").addEventListener("click", async () => {
  await zyv.push.enable();
});
```

Then send notifications from your server with the secret key. See [Vybase Mail, Push, Remote Config, and Calls](https://blog.vybase.in/articles/vybase-mail-push-remote-config-and-calls/) for the server-side example.

Vybase web passkeys are tied to browser origins, and native Android passkey support is not currently available in Vybase Auth. Test every sign-in method inside the installed app, including Google and email links, before distributing it.

## Build through an AI assistant

If you use the Vybase Remote MCP server, an assistant can start a build with the `build_android_app` tool after the site is deployed:

```text
Build an Android app for my chai-shop site on Vybase.
Tell me when the build is ready and give me the installation details.
```

## Build limits

| Plan | Android builds per month |
| --- | ---: |
| Free | 3 |
| Launch (₹299/month) | 8 |
| Pro (₹499/month) | 15 |
| Studio (₹1,999/month) | 50 |

Because ordinary website changes do not require a rebuild, the Free allowance is often enough for a small app. Only one build for the same app can run at a time.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| A browser address bar appears at the top | Open `https://your-domain/.well-known/assetlinks.json`. Confirm the package name and SHA-256 fingerprint, including Google Play's signing fingerprint for Play installs |
| The new APK will not install over the old one | Confirm the package name is identical and the update uses the same signing key |
| Refreshing a page shows 404 | Enable `spa: true` for a client-side router, or configure the appropriate rewrites |
| Sign-in returns to the wrong page | Check the Site URL and allowed redirect URLs in Auth settings |
| The build cannot start | Confirm the site has a production deployment, no other build is running, and you have builds remaining |

Deploy your site from the [Vybase Console](https://console.vybase.in), read the [Android build documentation](https://docs.vybase.in/android/), or start with [Vybase](https://vybase.in).

— Hamza Ali · Founder & CEO, Vybase Platforms
