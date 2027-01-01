---
title: "Vybase Authentication: Google, Passkeys, and Email Codes"
description: "Add Google, email, and passkey sign-in to your app, protect user data with access rules, and compare the Google setup with Firebase and Supabase."
pubDate: 2026-12-27T00:27:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-authentication-and-security-cover.png
coverAlt: "Authentication and security — Vybase"
updatedDate: 2027-01-01
points:
  - "Google sign-in works without a Google Cloud project: turn it on and call the SDK."
  - "Email codes, magic links, passkeys, two-step sign-in and a ready-made login page are included."
  - "Access rules decide what each signed-in user can read and change."
  - "Passwords are stored as scrypt hashes, and leaked ones are refused."
---

Authentication is often the first integration that delays a launch. You need a Google consent screen, a way to send sign-in codes, redirect URLs, session handling, and rules that stop one user from reading another user's data. Vybase Auth puts those pieces in the same project as your database and storage.

This guide covers Zero-Setup Google Sign-In first, then email passwords and codes, passkeys, signing in with a Vybase account, and the security controls around them.

## Zero-Setup Google Sign-In

Enable Google under your project's sign-in methods and call the SDK. Vybase's shared Google app handles the OAuth flow, so you do not need to create a Google Cloud project or copy a client secret.

Install the JavaScript SDK:

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

Then start the sign-in:

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME");

await zyv.auth.signInWithOAuth({
  provider: "google",
  redirectTo: window.location.origin + "/welcome",
});
```

The redirect URL must be your project's Site URL or a URL listed under Auth → URL configuration. The SDK completes the sign-in when the browser returns.

The shared provider works for testing and production, with two trade-offs. The Google screen displays "Vybase", and Android or Flutter apps use a browser sheet rather than native one-tap sign-in. Until Vybase completes its background check of a new app, the shared setup allows 100 Google users. Add your own Google OAuth credentials in Sign-in methods when you want your own name and logo, native sign-in through `zyv.auth.signInWithIdToken`, or removal of that starting limit.

GitHub, Microsoft, Facebook, and Discord are also available, either through Vybase's shared apps or your own provider credentials.

![Overview: Google; Email; Passkeys; Access rules](https://blog.vybase.in/images/articles/vybase-authentication-and-security-overview.png)

## How Google sign-in compares with Firebase and Supabase

| Provider | What you set up for Google sign-in on the web |
| --- | --- |
| Vybase | Turn Google on. A shared Google app is ready, and your own Google client is optional |
| [Firebase Authentication](https://firebase.google.com/docs/auth/web/google-signin) | Turn Google on in the Firebase console |
| [Supabase Auth](https://supabase.com/docs/guides/auth/social-login/auth-google) | Create an OAuth client in Google Cloud, then enter its client ID and secret |

I read both providers' own guides on 1 January 2027. Firebase is as quick as Vybase for basic Google sign-in. Supabase asks for your own Google client from the start. On Vybase you can begin with the shared app and add your own client before launch.

## Email, passwords, and magic links

```js
const signUp = await zyv.auth.signUp({
  email: "asha@example.com",
  password: userPassword,
  ageConfirmed: true,
  redirectTo: "https://example.com/welcome",
});

const signIn = await zyv.auth.signInWithPassword({
  email: "asha@example.com",
  password: userPassword,
});

// Passwordless email code
await zyv.auth.signInWithOtp({ email: "asha@example.com" });
await zyv.auth.verifyOtp({ email: "asha@example.com", code: "123456" });

// Magic link, if enabled
await zyv.auth.signInWithMagicLink({
  email: "asha@example.com",
  redirectTo: "https://example.com/welcome",
});
```

Email codes expire after 10 minutes, work once, and stop working after five wrong guesses. Passwords are stored as scrypt hashes, and leaked-password protection is on by default. Magic links work once and expire after 15 minutes. Opening the emailed link first shows a confirmation page, which prevents email scanners from consuming the link automatically.

The SDK returns API errors as `{ data, error }`. Branch on `error.code`, for example `invalid_credentials`, `otp_invalid`, `rate_limited`, or `redirect_not_allowed`.

If you do not want to build login screens, use the hosted login page:

```js
await zyv.auth.signInWithHostedPage({ redirectTo: "https://example.com/welcome" });
```

## Passkeys and two-step verification

Enable Passkeys in Sign-in methods. A signed-in user can register a passkey from an account settings screen and use it for later sign-ins:

```js
await zyv.auth.registerPasskey();

// Later, on the sign-in screen
await zyv.auth.signInWithPasskey();
```

Passkeys use WebAuthn with user verification required. Vybase stores the public key, not a biometric or private key. Each passkey is bound to the website's host, and a user can register up to ten. Passkeys currently work on the web; native Android and iOS passkey flows are not supported yet.

For authenticator-app two-step verification, set the project to off, optional, or required. Users receive ten recovery codes. A custom login screen handles the second step like this:

```js
const r = await zyv.auth.signInWithPassword({ email, password });

if (r.data?.mfa?.required === "verify") {
  await zyv.auth.mfa.verify({ token: r.data.mfa.token, code });
}
```

The hosted login page handles this flow automatically.

## Sign in with Vybase

Your app can offer "Continue with Vybase" alongside other providers. The provider name in the SDK is `vybase`:

```js
await zyv.auth.signInWithOAuth({
  provider: "vybase",
  redirectTo: "https://example.com/welcome",
});
```

Apps that already use the older provider name keep working without a change.

For an application that is not otherwise using the Vybase SDK, register an OAuth app under Account → OAuth apps and use the OpenID Connect discovery document. Check the discovery document for the current issuer and endpoints rather than hard-coding them.

## Guest accounts and migration

`zyv.auth.signInAnonymously()` creates a guest user with a real user ID. When the guest later links an email or a Google account with `linkIdentity`, the user ID stays the same, so their documents and files remain theirs. Guests who have not returned for 30 days are deleted by default.

If you are moving from Firebase or Supabase, you can import existing users with their IDs and password hashes. Vybase checks the old hash at the first sign-in and replaces it, so users do not have to reset their passwords.

## Secure the data behind the login

Signing a user in only establishes identity. Access rules decide what that identity can do.

```json
{
  "read": "auth.uid == doc.owner_id || auth.role == 'admin'",
  "create": "auth != null && data.total > 0",
  "update": "auth.uid == doc.owner_id",
  "delete": "auth.role == 'admin'"
}
```

Set roles in `app_metadata` from the Console or a server using the secret key. Users cannot change their own `app_metadata`. A SQL table without rules is accessible only to the secret key.

| Key or token | Where it belongs |
| --- | --- |
| Publishable key (`pk_…`) | Browser, mobile app, public website |
| Secret key (`sk_…`) | Your server or Vybase Functions only |
| User access token | Sent with the signed-in user's requests; ES256 JWT, valid for 15 minutes |
| Personal access token | CLI, CI, or AI tools; can be limited to one project or read-only access |


Refresh tokens rotate when used, and reusing an old refresh token fails. If your own backend receives Vybase access tokens, verify the signature, issuer, audience, and expiry. The following server-side example reads the issuer and key location from the discovery document:

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const meta = await fetch("https://api.vybase.in/.well-known/openid-configuration")
  .then((r) => r.json());
const jwks = createRemoteJWKSet(new URL(meta.jwks_uri));

const { payload } = await jwtVerify(token, jwks, {
  issuer: meta.issuer,
  audience: "prj_REPLACE_ME",
  algorithms: ["ES256"],
});

console.log(payload.sub, payload.aal);
```

Cache the discovery metadata in your server rather than fetching it for every request.

## Additional abuse and privacy controls

- **Bot protection:** enable an invisible challenge on sign-up, sign-in, code requests, and password resets, or connect your own CAPTCHA.
- **App Check:** start in monitor mode, review verified and unverified calls, then enforce it for database, storage, and SQL requests.
- **Key leak scanner:** every site deployment is scanned for exposed secrets. The scanner warns you and emails the team; it does not block the deployment, so rotate any exposed key immediately.
- **User data rights:** users can export their data with `zyv.auth.exportMyData()` and delete their account with `zyv.auth.deleteMyAccount()`.

Before launch, test your rules as three different callers: signed out, the owner of a record, and a different signed-in user. That catches more problems than testing only the happy path.

Enable sign-in methods in the [Vybase Console](https://console.vybase.in), read the [authentication documentation](https://docs.vybase.in/auth/), or start from [Vybase](https://vybase.in).

— Hamza Ali · Founder & CEO, Vybase Platforms

## Sources

- [Firebase: Google sign-in on the web](https://firebase.google.com/docs/auth/web/google-signin)
- [Supabase: Google login](https://supabase.com/docs/guides/auth/social-login/auth-google)
