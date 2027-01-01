---
title: "Introducing Vybase Visual Form Builder"
description: "Build multi-step forms, conditional surveys, and auto-scored quizzes without code, then collect responses, view charts, and send respondents a clear receipt."
pubDate: 2026-12-27T00:29:00Z
category: Launch
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-visual-form-builder-cover.png
coverAlt: "Vybase Visual Form Builder — Vybase"
updatedDate: 2027-01-01
points:
  - "Build a form from 15 templates by dragging fields, without code."
  - "It can have several pages, questions that depend on answers, and quizzes that mark themselves."
  - "Share it as a link, inside a page or as a popup. Answers come with charts and a CSV file."
---

Vybase Forms now includes a visual form builder. You can start from a template, arrange fields, add conditional logic, publish a hosted link, and review responses in the same Vybase project as your database, hosting, and email. If you prefer to write your own HTML, the original form endpoints still work.

This article walks through an event registration form and a short quiz, then compares the builder with Google Forms and Netlify Forms. You can try a published example at [Vybase Early Access & Feedback](https://api.vybase.in/f/vybase-early-access-feedback).

## Start with a visual template

In the [Vybase Console](https://console.vybase.in), open your project's Forms section and create a form. A full-screen gallery shows a visual preview of every template, with search and category filters. There are 15 templates, including a blank form:

| Category | Templates |
| --- | --- |
| Starter | Blank Form |
| Business | Contact & Project Inquiry; Client Onboarding Intake; Sales Demo & Consultation; Job Application |
| Product | Early Access & Waitlist; Product Feedback & NPS; Feature Request; Bug Report |
| Events | Event Registration; Workshop / Webinar RSVP; Speaker / Sponsor Inquiry |
| Surveys | Customer Satisfaction (CSAT) Survey; Quick Knowledge Quiz; Course / Training Evaluation |

Every template is editable. Drag fields into order, set a field to full or half width, and preview the result on desktop and mobile. Published forms use either a two-column split layout or a centered card, with navy, terracotta, forest, or slate accents. You can also add your own logo.

![Vybase Forms template gallery in the Console](https://blog.vybase.in/images/articles/forms-template-gallery.png)

## Build a multi-step event registration

Open the **Event Registration** template. A useful registration flow has three pages:

1. **About you:** name, email, and phone.
2. **Session details:** date, preferred time, and attendance mode.
3. **Additional information:** conditional questions and any files.

Insert page breaks between those groups. Respondents see a progress bar, and each step is validated before they continue. Use section headings and paragraph blocks to explain a group of questions.

The builder has 15 input types and three layout elements:

| Purpose | Elements |
| --- | --- |
| Text and contact details | Short text, long text, email, phone, URL |
| Numbers and dates | Number, date, time, rating |
| Choices | Dropdown, radio cards, checkboxes, yes/no toggle, matrix grid |
| Files | File upload |
| Layout | Section heading, paragraph, page break |

A form can contain up to 80 fields and layout elements. A matrix grid supports up to 20 rows, which is enough for a Likert-style survey such as rating venue, content, and speakers on the same scale. File uploads accept up to five files per submission, with a limit of 5 MB per file and 10 MB in total.

## Show questions only when they apply

Conditional logic displays a field when another answer equals a value, does not equal a value, contains a value, or is not empty.

For example, add a radio question named `attendance` with the options "In person" and "Online". Then show "Do you need parking?" only when `attendance` equals "In person". The stored condition looks like this:

```json
{
  "fieldId": "attendance",
  "operator": "equals",
  "value": "In person"
}
```

You configure this in the editor; you do not need to write JSON. The server evaluates the same condition when the form is submitted, so a hidden required field does not block submission and hidden answers are left out of the receipt.

## Turn a form into an auto-scored quiz

Enable quiz mode and set a correct answer and point value for dropdown, radio, checkbox, or short-text questions. If you do not set points, a scored question is worth one point.

Scoring happens on the server. Text matching ignores differences in letter case and repeated whitespace. For checkbox questions, the selected set must match exactly, regardless of order. The respondent sees their score, percentage, and a review of their answers on the confirmation screen.

Use this for training checks, classroom exercises, or onboarding tests. Because the receipt reveals correct answers, it is not suitable for a high-stakes exam where later respondents could reuse those answers.

## Design the confirmation screen

A plain "Submitted" message leaves people unsure whether the data arrived. Vybase Forms shows a receipt after the submission is saved:

- A confirmation message and the time of submission.
- A reference ID that the respondent can copy.
- An expandable summary of the submitted answers.
- A print option for keeping or saving the receipt as a PDF.
- A short "What happens next" section, which you can customize with two or three steps.

Write next steps that match your actual process. "We will email the venue address two days before the workshop" is more useful than a generic promise to be in touch. You can also enable an optional confirmation email to the respondent, or redirect to another URL after submission.

![Confirmation receipt shown after submitting a Vybase form](https://blog.vybase.in/images/articles/forms-confirmation-receipt.png)

## Publish, embed, and close

Choose a custom URL slug and switch the form between draft, published, and closed. A published builder form is available at `https://api.vybase.in/f/<slug>`. You can close it automatically at a set date or after a maximum number of submissions, which is useful for workshops with limited seats.

Share the link directly, embed the form as an iframe, or use a popup button:

```html
<iframe src="https://api.vybase.in/f/your-form-slug"
        width="100%" height="760"
        loading="lazy"
        title="Workshop registration"></iframe>
```

## Read and analyze responses

The Console stores each response with its files. You can search submissions, open a full response, export CSV, and delete entries. The summary view shows total responses, today's responses, a seven-day trend, and charts for choice, rating, and matrix questions.

Enable owner email notifications or send submissions to a webhook. A Vybase Function can also react to the `form.submitted` trigger, for example to create a database record or add a job to a queue.

```text
Respondent
   |  hosted link / iframe / your HTML
   v
Vybase Forms endpoint
   |-- spam checks and validation
   |-- stored submission and files
   |-- owner email notification
   |-- webhook or function trigger
   v
Console: responses, charts, CSV
```

Spam protection includes a honeypot field and rate limiting. An additional bot check can be enabled in the form settings.

## Keep using custom HTML when you need it

The visual builder does not replace coded forms. On a Vybase-hosted site:

```html
<form data-vybase-form name="contact">
  <label>Email <input type="email" name="email" required></label>
  <label>Message <textarea name="message" required></textarea></label>
  <button type="submit">Send</button>
</form>
```

From any other website, post to `https://api.vybase.in/f/<form id>`. Add a hidden honeypot input named `_gotcha` if you write the HTML yourself.

## Vybase Forms vs Google Forms vs Netlify Forms

| Capability | Vybase Forms | Google Forms | Netlify Forms |
| --- | --- | --- | --- |
| How you create a form | Visual builder, or your own HTML | Visual builder | Write HTML and add Netlify's form attributes |
| Hosted shareable page | Yes | Yes | Your site provides the page |
| Multi-page forms and quizzes | Page breaks, conditional fields, server-side quiz scoring | Sections, section navigation, and quiz mode | Build the interaction yourself |
| Response analysis | Summary charts, response details, CSV | Summary charts and Google Sheets integration | Netlify submissions dashboard, notifications, integrations |
| Custom confirmation | Receipt, answer review, printable copy, next steps, or redirect | Confirmation message | Thank-you page or custom redirect |
| Connection to your backend | Same Vybase project, webhooks, function triggers | Google Workspace and add-ons | Netlify integrations and functions |
| Free submission allowance | 1,000/month per project | Available with a Google account | Free and unlimited on credit-based plans |

Google Forms remains a good choice for teams that already work in Google Sheets and need collaborative editing within Google Workspace. Netlify Forms is a good choice if your site is already on Netlify and you want to own every line of the form markup; on Netlify's credit-based plans, form submissions are free and unlimited. Vybase Forms is useful when you want a ready-made hosted form and the option to connect its submissions to your application backend.

## Limits

| Plan | Form submissions per month, per project |
| --- | ---: |
| Free | 1,000 |
| Launch (₹299/month) | 5,000 |
| Pro (₹499/month) | 20,000 |
| Studio (₹1,999/month) | 35,000 |

When a project reaches its monthly limit, new submissions are rejected until the next month or an upgrade. All forms in the same project share that allowance.

Create a form in the [Vybase Console](https://console.vybase.in), read the [Forms documentation](https://docs.vybase.in/forms/), or learn more about [Vybase](https://vybase.in).

— Hamza Ali · Founder & CEO, Vybase Platforms

## Sources

- [Netlify Forms usage and billing](https://docs.netlify.com/manage/forms/usage-and-billing/)
- [Google Forms](https://www.google.com/forms/about/)
