---
title: "Vybase Pay: UPI, Cards, and Shop Checkout for Indian Apps, Websites, and Counters"
description: "Take test payments today with Vybase Pay: UPI and cards, payment links, GST invoices, refunds, Android and Flutter checkout, printed QR standees, and a voice counter. Real money opens with the payment partner."
pubDate: 2026-12-28T16:00:00Z
category: Launch
author: Hamza Ali
authorRole: "Founder & CEO, Zyvraon Terminals Pvt Ltd"
featured: true
cover: /images/articles/vybase-pay-upi-card-payments-cover.png
coverAlt: "Vybase Pay — UPI, cards, links, and shop counters"
faq:
  - question: "What is Vybase Pay?"
    answer: "Vybase Pay is the merchant payments product from Zyvraon Terminals Pvt Ltd. A shop at pay.vybase.in can take UPI, card, and netbanking payments for an app, a website, a payment link, or a physical counter. Every shop starts in test mode."
  - question: "Can I take real money with Vybase Pay today?"
    answer: "Shops start with test payments. Real payments open with the licensed payment partner after verification. Until a shop turns real payments on, buyers only move test money. Deliver goods only when the order mode is live and your server has confirmed pay.paid."
  - question: "Does Vybase Pay support UPI and cards?"
    answer: "Yes. On a computer the checkout shows a UPI QR code. On a phone it offers UPI apps. Cards and netbanking open on the payment partner's page, so card numbers never reach Vybase or the shop's own site."
  - question: "Is there a native checkout for Android and Flutter?"
    answer: "Yes. The Android library and the Flutter plugin open a native checkout sheet. On iPhone, open the order checkout URL in a browser. The native iOS sheet is not available yet."
  - question: "Can a physical shop print a QR standee and hear when a payment arrives?"
    answer: "Yes. Print Studio makes standees and tent cards as PDF or pictures. The Counter Screen lets staff type an amount, show a QR code, and announce the paid amount in Hindi or English using the browser's own voice."
  - question: "Can a founder aged 13 to 17 use Vybase Pay?"
    answer: "A founder from age 13 can run a shop in test mode and invite a parent. The parent joins with their own account, sees payments, and can give refunds. Real payments for owners under 18 stay closed until that path is opened."
---

Vybase Pay is the payments product for Indian apps, websites, and physical shops. Open [pay.vybase.in](https://pay.vybase.in), name the shop, and start with test payments. The same shop can later take UPI, cards, and netbanking, send a payment link, print a QR standee, and show a counter screen that speaks when the money arrives.

> **Direct answer:** Vybase Pay lets a developer or shopkeeper collect payments in India from one console. Test mode is open now. Real payments open with the payment partner after verification. Card numbers stay on the partner's page. Your server, not the browser, decides that an order is paid.

This article covers what is built and open: shop accounts, Test and Live modes, the three-part checkout, payment links, GST invoices, refunds, webhooks, fees, bank transfers, disputes, native Android and Flutter checkout, printed QR codes, the voice counter, merchant verification, brand checks, buyer reports, and parent co-management for founders aged 13 to 17.

![Overview: Test and Live; Checkout; Shop tools; Trust](https://blog.vybase.in/images/articles/vybase-pay-upi-card-payments-overview.png)

## What Vybase Pay is for

A cake shop, a coaching app, and a weekend stall have the same job: show a price, take the money, give a receipt, and know that the payment is real. Vybase Pay puts that job in the same Vybase account as hosting, auth, and storage.

| Surface | Who uses it | What the buyer does |
| --- | --- | --- |
| App or website checkout | Developer | Pays inside the shop's page or app |
| Payment link | Shop or creator | Opens a link from WhatsApp, SMS, or email |
| Printed QR standee | Physical shop | Scans a code on the counter, table, or door |
| Counter Screen | Staff at a till | Types the amount; the buyer scans the screen |

A shop is a Vybase project. The shopkeeper sees the shop name. Teammates on that project can open the same Pay console. Payments, customers, and settings stay apart when you add another app, website, or shop.

## Test mode and Live mode

Every shop begins in **test mode**. The landing line is exact: you begin with test payments, so you can try everything safely. In test mode a built-in test bank can approve, decline, or simulate a late bank. No real money moves.

**Live mode** is the real-payments path. UPI, cards, and netbanking then run through the licensed payment partner. A shop turns real payments on only after verification. Until that switch is on, the console says real payments are not on yet, and test payments stay under Test.

| Mode | Money | Who can use it today | What you may deliver |
| --- | --- | --- | --- |
| Test | Test bank only | Every shop, at once | Nothing real. Use it to wire checkout, webhooks, and receipts |
| Live | Real UPI, cards, netbanking | A verified shop, after real payments are opened and turned on | Goods or access, and only after your server sees `pay.paid` with `mode: "live"` |

The project's keys serve both modes. Once a shop has turned live payments on, a public key cannot create test orders, and a stranger's test payment does not start a function.

Vybase Pay pricing for live payments is not published as a public rate card. The console shows the fee and tax on each payment after real payments are running. Check [pay.vybase.in](https://pay.vybase.in) and the shop's Settlements page for the figures that apply to that shop.

## Three-part checkout and the green receipt

The buyer sees a short checkout in the shop's name and colours.

1. **The order.** Shop name, item, and amount in rupees.
2. **The payment.** On a computer, a UPI QR code. On a phone, UPI apps. Cards and netbanking open the partner's page. If the shop did not send a mobile number, checkout asks for one, because the partner requires it.
3. **The receipt.** After Vybase confirms the payment with the partner, the buyer sees a green **Payment received** page with the amount, item, time, and order id. A GST invoice link appears when the shop issues one.

The page the buyer lands on is not proof of payment. Vybase marks an order paid only after the partner confirms it, by a signed webhook or by asking the partner's API. If the bank is slow, the waiting page says so and asks the buyer not to pay a second time.

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME");

const { data: order, error } = await zyv.pay.checkout({
  price: "cake_500g",
  quantity: 2,
});

if (order?.status === "paid") {
  // Show thanks in the browser. Deliver only from your server.
}
```

The price comes from the shop's price list in the console, never from the browser. The browser sends a price id. A server or Vybase Function with the secret key may create an order with an amount in paise.

```js
const server = createClient("https://api.vybase.in", process.env.VYBASE_SECRET_KEY);

await server.pay.orders.create({
  amount: 49900, // ₹499.00
  title: "Custom cake",
  gstRate: 1800, // 18%
  hsn: "1905",
  idempotencyKey: `cart-${cartId}`,
});
```

Money is stored in whole paise. The same idempotency key never creates two orders.

## Payment links, products, and GST invoices

In the Pay console, **Products** holds the price list. **Payment links** let you send a buyer straight to checkout without building a page. **Invoices** lists GST invoices for paid orders. A company buyer can send a GSTIN and a state code so those details appear on the invoice.

Use a payment link for a WhatsApp order, a deposit, or a one-off service. Use a product id when the same item is sold again from an app.

## Refunds, webhooks, fees, transfers, and disputes

Refunds are a server action. The secret key is required. A refund can be partial. Two refunds cannot exceed the payment. A payment under dispute cannot be refunded, because the buyer could otherwise receive the money twice.

```js
await server.pay.refund(orderId, {
  amount: 10000,
  reason: "One piece was missing",
  idempotencyKey: `refund-${ticketId}`,
});
```

Webhooks tell your server about `pay.paid`, `pay.failed`, and `pay.refunded`. Verify the raw body:

```js
import { verifyPayWebhook } from "@vybase/js";

const ok = await verifyPayWebhook(
  rawBody,
  request.headers.get("x-vybase-signature"),
  process.env.VYBASE_PAY_WEBHOOK_SECRET, // whsec_… from Pay → Developers
);
```

A webhook older than five minutes is rejected. Treat the event id as already handled if it arrives twice.

After real payments are on, **Settlements** shows what is waiting for the bank: payments, fees and their tax, and refunds since the last transfer. The partner sends money to the shop's bank account, usually about two working days after a payment. Each transfer then lists its bank reference. **Disputes** is where the shop sends proof or accepts the claim.

Until real payments are open for shops, admins can preview example settlements and disputes. Those examples are labelled as examples. They are not real transfers.

## Native checkout for Android and Flutter

Android apps can use the native Vybase Pay library. Flutter apps use the `vybase_pay` plugin, which carries the same checkout.

```kotlin
VybasePay.checkout(this, checkoutUrl) { result ->
    if (result == VybasePay.Result.PAID) showThanks()
}
```

```dart
final order = await zyv.pay.createOrder(price: 'cake_500g');
final result = await VybasePay.checkout(order.checkoutUrl!);
if (result == PayResult.paid) showThanks();
```

`PAID` comes from Vybase's server. A UPI app returning to your activity is not enough. On iPhone, open `order.checkoutUrl` in a browser. The native iOS sheet is not available yet.

In test mode the Flutter sheet lets you play the bank. Deliver only from a function that listens to `pay.paid`, and only when `order.mode` is `live`.

## Printed QR standees and Print Studio

A physical shop can take payments without a card machine. In **QR codes & counter**, create a code for the front counter, a table, or the door. The amount can change later. The printed paper stays.

Print Studio draws standees and tent cards in the shop's look, in Hindi or English, and exports a PDF or a picture. Print at 100 percent, not "fit to page", and scan the code once before you stick it on. Test codes say they are test codes. Print the real ones under Live after real payments are on.

## Counter Screen with a voice

The Counter Screen is for a phone or tablet at the till. Staff type the amount, the buyer scans the screen, and the page says out loud when the payment is there. The voice uses the browser's own speech. Nothing is sent away for the announcement. Staff can switch Hindi or English, mute the voice, and try a sample amount.

The counter checks the payment with Vybase. A green screen and a spoken amount mean the server marked that sale paid.

## Verification, brand, reports, and young founders

**Merchant verification** happens on Vybase pages, one question at a time. PAN, bank account, and papers are checked and passed to the payment partner. Vybase does not store those papers in the shop database. Aadhaar is collected on the partner's own screen. A person without a company can start this path. The partner makes the final KYC decision.

**Brand verification** puts the shop name in large type and "by" the person or business that receives the money underneath. A shop can prove the name with its own site, a public page that carries the shop's code, or a review by Vybase. In the buyer's UPI app, the bank's registered name is what appears. A payment service cannot change that. Udyam registration and a current account in the brand name are the way to show the brand at the bank.

**Buyer reports** start from checkout. Repeated reports can pause a shop until an admin has looked.

**Founders aged 13 to 17** can run a shop with a parent. The owner enters a birthday once. For an adult, Vybase keeps only that the person is an adult. A parent joins by a one-time link, signs in with their own account, and confirms with a code on their own phone. The parent sees every payment, receives mail, can give refunds, and can stop real payments. With the payment gateway, the parent is the merchant and completes the partner's KYC. Real payments for owners under 18 are not open yet. Test mode has the full shop tools. At 18, the parent's access ends.

## How a developer should ship this

1. Create the shop at [pay.vybase.in](https://pay.vybase.in) and stay in Test.
2. Add a product, a payment link, and one printed code.
3. Wire `zyv.pay.checkout` on the site, or the Android or Flutter sheet in the app.
4. Confirm payment on the server with a webhook or `orders.get` and the secret key.
5. Complete verification when you are ready for real money, and turn Live on only after the console says the shop is verified.

Pair Pay with [Vybase hosting](https://blog.vybase.in/articles/vybase-hosting-storage-and-edge-functions/) for the shop site, [Vybase Auth](https://blog.vybase.in/articles/vybase-authentication-and-security/) for signed-in buyers, and [Vybase Mail](https://blog.vybase.in/articles/vybase-mail-push-remote-config-and-calls/) for support addresses.

Start at [pay.vybase.in](https://pay.vybase.in). The rest of the platform is documented at [docs.vybase.in](https://docs.vybase.in). A public Pay reference page is not on the docs site yet; the console and this article are the current guides.

— Hamza Ali · Founder & CEO, Zyvraon Terminals Pvt Ltd

## Frequently asked questions

### What is Vybase Pay?

Vybase Pay is the merchant payments product from Zyvraon Terminals Pvt Ltd. A shop at pay.vybase.in can take UPI, card, and netbanking payments for an app, a website, a payment link, or a physical counter. Every shop starts in test mode.

### Can I take real money with Vybase Pay today?

Shops start with test payments. Real payments open with the licensed payment partner after verification. Until a shop turns real payments on, buyers only move test money. Deliver goods only when the order mode is live and your server has confirmed pay.paid.

### Does Vybase Pay support UPI and cards?

Yes. On a computer the checkout shows a UPI QR code. On a phone it offers UPI apps. Cards and netbanking open on the payment partner's page, so card numbers never reach Vybase or the shop's own site.

### Is there a native checkout for Android and Flutter?

Yes. The Android library and the Flutter plugin open a native checkout sheet. On iPhone, open the order checkout URL in a browser. The native iOS sheet is not available yet.

### Can a physical shop print a QR standee and hear when a payment arrives?

Yes. Print Studio makes standees and tent cards as PDF or pictures. The Counter Screen lets staff type an amount, show a QR code, and announce the paid amount in Hindi or English using the browser's own voice.

### Can a founder aged 13 to 17 use Vybase Pay?

A founder from age 13 can run a shop in test mode and invite a parent. The parent joins with their own account, sees payments, and can give refunds. Real payments for owners under 18 stay closed until that path is opened.
