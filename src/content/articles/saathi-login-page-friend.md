---
title: "Saathi: Why Vybase's Login Friend Covers Its Eyes"
description: "Meet Saathi, the small blue friend on the Vybase sign-in page. Why it covers its eyes for your password, and how ten small pictures make it move."
pubDate: 2027-01-01T06:40:00Z
category: Engineering
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/saathi-login-page-friend-cover.png
coverAlt: "Saathi: Why Vybase's Login Friend Covers Its Eyes"
points:
  - "Saathi covers its eyes while the password box is open, and peeks with one eye when you choose to show the password."
  - "It knows which box is open. It never reads what is in it, and a test checks that."
  - "It is ten still pictures, 50 KB in all, moved by a little code in your browser. No video and no AI."
faq:
  - q: "Can Saathi see my password?"
    a: "No. It only knows which box has the cursor. The code that moves it never reads the text in a box, and an automatic test fails if that ever changes."
  - q: "Does covering its eyes make my password safer?"
    a: "No. It is a friendly sign, not a lock. A long password you use nowhere else, a passkey and two-step sign-in are what keep an account safe."
  - q: "Is Saathi an AI?"
    a: "No. Every movement is ordinary code that runs in your browser. No AI model is asked anything, so moving it costs nothing."
  - q: "Can I stop it from moving?"
    a: "Yes. Turn on \"reduce motion\" in your phone's or computer's settings. Saathi then changes its pose without moving."
  - q: "Will people who use my app see Saathi?"
    a: "No. It stands only on the sign-in and sign-up pages of the Vybase Console, not on the sign-in page of an app you build."
---

Saathi is the small blue friend on the sign-in and sign-up pages of the Vybase Console. It covers its eyes while the password box is open, as a friendly way to say "this part is yours". It is made of ten still pictures, 50 KB in all, and a little code in your browser moves them. There is no video and no AI in it.

![Saathi, a round blue figure, stands on the Google button beside the words Welcome back and says: Hi! Good to see you.](https://blog.vybase.in/images/articles/saathi-says-hello.png)

*The live sign-in page on 1 January 2027.*

Saathi means "companion" in Hindi. A sign-in page is usually the coldest page of a product: two boxes and a button. We wanted someone to be standing there when you arrive.

## What does Saathi do on the page?

It reacts to where you are in the form, and to nothing else.

| What happens | What Saathi does |
| --- | --- |
| The page opens | It comes up, waves and says hello |
| You click the email box | It looks down toward the box |
| You click the password box | It covers both eyes |
| You press the eye to show the password | It keeps one paw up and peeks with one eye |
| The password doesn't match | Its ears go down, and it asks you to try once more |
| Your account is there | It jumps twice and waves |

![Four close-ups of Saathi on the live page: it says hello, looks toward the email box, covers both eyes, and peeks with one eye.](https://blog.vybase.in/images/articles/saathi-four-moments.png)

It says one short line at a time, in English or Hindi, and the line is gone after about four seconds. The joke about not looking comes only once on each device. A joke is only one once.

## Why does it cover its eyes?

Because everybody understands it without reading. When a friend stands beside you at a cash machine, they look away. Saathi does the same.

When you press the eye to show your password, you have decided that it may be seen. So Saathi peeks. But with its eyes covered it never looks through its fingers. That is a rule in the code, and a test checks it.

It is a sign, not a lock. What keeps your account safe is a long password you use nowhere else, a passkey, and two-step sign-in. We wrote about those in [Vybase Authentication and Security](https://blog.vybase.in/articles/vybase-authentication-and-security/).

## Can it read what you type?

No. Saathi is told one thing: which box is open. It is never told what is in it.

Another test reads Saathi's own code. If anybody adds a line there that reads the text of a box, the test fails. We did this because "it doesn't look" should be something we can check, not only something we say.

## Why ten pictures and not a video?

A video of a moving figure is the usual way. For this job it had three problems.

- **Size.** A video with a see-through background needs one file for Chrome and Firefox and another for Safari. In [Jake Archibald's test](https://jakearchibald.com/2024/video-with-transparency/) one short clip was 1.1 MB in the first format and 3.4 MB in the second. A cleverer way to pack it brought it down to 460 KB in newer browsers (read on 31 December 2026). Our ten pictures are 50 KB together.
- **Answers.** A video plays from start to end. Saathi has to stop in the middle of a wave, because you have just clicked the password box.
- **Repeats.** A loop looks the same every time. Saathi breathes, blinks and tilts its head at slightly different moments.

The ten pictures are the body, the face, two ears, two arms, two paws and two feet. The eyes and the mouth are drawn by the page itself, so they can look, blink and smile.

## How do still pictures move?

Each part hangs on a spring that exists only as a few numbers. We say where an ear should be. The spring pulls it there, lets it go a little too far, and brings it back. That small mistake is what makes it look alive.

This is the whole idea in a few lines:

```js
// A number that follows another number, the way a spring does.
function spring(stiffness, damping) {
  let at = 0, speed = 0;
  return (target, dt) => {
    speed += (stiffness * (target - at) - damping * speed) * dt;
    at += speed * dt;
    return at;
  };
}

const ear = spring(120, 9);

// In every frame: dt is the time since the last one, in seconds.
earPicture.style.transform = `rotate(${ear(40, dt)}deg)`;
```

With these numbers the ear swings to about 49 degrees before it settles at 40. Change `damping` to 22 and the swing is gone.

Between two small movements no script runs at all. In a tab that you aren't looking at, nothing moves.

## What about people who don't want it?

Saathi is decoration, so the page has to be complete without it.

- Everything it says, the page says too. Screen readers skip it.
- It can't be clicked, and it makes no sound.
- With "reduce motion" turned on it changes its pose and doesn't move. What moves for more than five seconds needs a way to stop it, says the [web's accessibility standard](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide), and we think that is right.
- If its pictures don't load, you see a normal sign-in page.

## Where can you meet it?

Open the [Vybase Console](https://console.vybase.in) and click the password box. You don't have to type anything.

If you build your own app on [Vybase](https://vybase.in), its sign-in page stays yours, without our figure on it. How sign-in works there is in the [authentication guide](https://docs.vybase.in/auth/).

— Hamza Ali · Founder & CEO, Vybase Platforms
