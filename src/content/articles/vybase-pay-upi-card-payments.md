---
title: "Vybase Pay in Test Mode: Build Your Checkout First"
description: "Set up a practice shop in Vybase Pay, share a payment link, approve a test payment and refund it. Real payments are not open yet."
pubDate: 2027-01-01T06:00:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-pay-upi-card-payments-cover.png
coverAlt: "Vybase Pay in Test Mode: Build Your Checkout First"
points:
  - "Vybase Pay is in test mode today. You can build and try the whole checkout, and no real money moves."
  - "Real payments are not open yet, so don't promise them to your buyers."
  - "Your server decides that an order is paid. A message in the browser is never proof."
faq:
  - q: "What is Vybase Pay?"
    a: "Vybase Pay is the payments part of Vybase, made for apps, websites and shops in India. It has a checkout, payment links, printed QR codes, a counter screen, refunds and GST invoices. Today all of it runs with test payments."
  - q: "Can I take real money with Vybase Pay today?"
    a: "No. Real payments are not open yet. Every shop works in test mode, where a practice bank answers and no money moves."
  - q: "Do I need documents to try it?"
    a: "No. A practice shop needs no paperwork. Keep identity papers and bank details out of tests."
  - q: "How do I know that an order is paid?"
    a: "Ask your server. Read the order there, or listen to the signed pay.paid webhook, and check the order, the amount and the mode. Deliver real goods only when the mode is live."
  - q: "What will real payments cost?"
    a: "There is no public rate yet. The fees shown in test mode are examples and don't tell you what a real payment will cost."
---

Vybase Pay lets you build a checkout for your app, website or shop and try it from start to finish with test payments. A practice bank says yes, no or "please wait", and no real money moves. **Real payments are not open yet.** This guide shows what you can do today at [pay.vybase.in](https://pay.vybase.in).

![Overview: Practice shop; Checkout; Ways to sell; Server check](https://blog.vybase.in/images/articles/vybase-pay-upi-card-payments-overview.png)

## What can you try today?

Everything a shop needs is there to practise with. A shop belongs to one Vybase project, so make a new project for it and keep real customers out.

| You want to | Use | What to check |
| --- | --- | --- |
| Sell one thing on a website | A button or a payment link | The buyer sees the price you saved |
| Sell at a stall or a table | **QR codes & counter** | The right place and amount appear |
| Send a list of items with a last day | A payment request | Quantities and the total, before you share it |
| Run an offer | A coupon | The amount after the discount |
| Try a membership | Subscriptions, in test only | The history of charges and the "Paid until" date |
| Take orders inside an app | The JavaScript SDK and webhooks | Your server checks the order before it delivers |

## How do you make a practice sale?

1. Open [pay.vybase.in](https://pay.vybase.in) with your Vybase Account, choose a new project and pick **Test**.
2. Under **Sell → Products**, add a price called "Paper kit" for ₹250. Give it the name `paper_kit` for your code.
3. Under **Buttons and reminders**, create a link from the product and open it. Check the shop, the title and the ₹250.
4. Look for **You play the buyer's bank** and press **Approve**.
5. Go back to **Payments** and open the order. Its number, amount and history should match.
6. Make another order and press **Decline**. It must not add to what you collected.

If you ever see a real payment prompt while you practise, stop. The [test mode guide](https://docs.vybase.in/pay/) has the same steps with more detail.

## What does the buyer see?

The checkout opens over your page, with your shop's name, logo and colour. On a computer it is laid out for a UPI QR code, on a phone for UPI apps, and there is a place for card and netbanking. In test mode the practice bank answers instead of a real one.

The price always comes from the shop's price list, never from the browser. In your code you name the price and the quantity:

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME");

const { data: order, error } = await zyv.pay.checkout({
  price: "paper_kit",
  quantity: 2,
  mode: "test",
  idempotencyKey: crypto.randomUUID(),
});

if (error) console.error(error.code);
```

Two kits at ₹250 come back as `50000`, because amounts are counted in paise. Write `mode: "test"` yourself, so the order can't be anything else. If you try the same order again after a lost connection, send the same `idempotencyKey`: it never makes two orders.

## How does your server know that an order is paid?

It listens to a webhook and checks the signature. A thank-you page, a message in the browser or a screenshot proves nothing.

```js
import { verifyPayWebhook } from "@vybase/js";

export async function readPayEvent(request, webhookSecret) {
  const text = await request.text();
  const signature = request.headers.get("x-vybase-signature");
  if (!(await verifyPayWebhook(text, signature, webhookSecret))) return null;
  return JSON.parse(text);
}
```

| Event | What to do |
| --- | --- |
| `pay.paid` | Compare the order, amount, currency and mode with your own cart |
| `pay.failed` | One try failed. Read the order again, because the next try can work |
| `pay.refunded` | Match the refund and its amount. After a part refund the order can still be paid |

The same event can arrive twice, so remember its id. Signatures older than five minutes are refused. Never send out real goods for a test order. More rules are in the guide for [checkout, orders and webhooks](https://docs.vybase.in/pay-developers/).

## How do refunds work in a test shop?

Open a paid test order, choose **Refund** and enter an amount. After ₹50 back on a ₹250 order, at most ₹200 is left to refund. The owner can set how much an admin may refund.

In code, a refund needs the secret key, so it runs on your server:

```js
const server = createClient("https://api.vybase.in", process.env.VYBASE_SECRET_KEY);

await server.pay.refund(orderId, {
  amount: 5000, // ₹50.00
  idempotencyKey: `refund-${ticketId}`,
});
```

## Can a physical shop try it, too?

Yes. **QR codes & counter** makes codes to print for a counter, a table or a sticker, in ten languages. You can change the amount later without printing again. The counter screen shows a code for the amount you type and says out loud when it is paid.

Keep test codes away from real customers. A test code can't take their money.

## What can test mode not do?

- **Take real money.** Real payments are not open yet.
- **Tell you a price.** There is no public rate, and the fees in test mode are only examples.
- **Prove a subscription with a real bank.** Subscriptions run with the practice bank only.

So use it for what it is good at: build the checkout, break it with **Try what goes wrong in real life**, and get your server's checks right. For the shop's own site, see [Vybase Hosting](https://blog.vybase.in/articles/vybase-hosting-storage-and-edge-functions/).

— Hamza Ali · Founder & CEO, Vybase Platforms
