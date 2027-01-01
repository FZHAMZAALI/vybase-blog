---
title: "Vybase Remote MCP and AI for Apps: Connect Cursor, Claude, and ChatGPT"
description: "Connect coding assistants to your Vybase backend through remote MCP, and add streamed AI features to your app without exposing model-provider keys."
pubDate: 2026-12-27T00:25:00Z
category: Feature
author: Hamza Ali
authorRole: "Founder & CEO, Vybase Platforms"
featured: false
cover: /images/articles/vybase-remote-mcp-and-ai-for-apps-cover.png
coverAlt: "Remote MCP and AI for apps — Vybase"
updatedDate: 2027-01-01
points:
  - "Connect Claude, ChatGPT or Cursor with one address: https://api.vybase.in/mcp. No secret key is pasted into the AI."
  - "The assistant can create projects, set up sign-in, manage data and deploy, with more than 50 tools."
  - "AI for Apps is something else: it lets your app's users talk to a model without seeing your key."
---

Vybase has two separate AI features. The **Remote MCP Server** lets a developer's AI client, such as Cursor, Claude, or ChatGPT, operate a Vybase backend. **AI for Apps** lets the end users of your application call a language model without exposing your model-provider key. They solve different problems and use different credentials.

| | Remote MCP Server | AI for Apps |
| --- | --- | --- |
| Used by | The developer and their coding assistant | Signed-in users of the developer's app |
| Credential | OAuth 2.1 consent or a personal access token | The app user's Vybase session |
| What it does | Creates projects, configures auth, manages data, deploys sites and functions | Generates chat replies, summaries, and other model output |
| Model billing | Depends on the AI client you connect | Your AI provider bills you directly |

## Connect Cursor, Claude, or ChatGPT

The server endpoint is:

```text
https://api.vybase.in/mcp
```

It uses Streamable HTTP and OAuth 2.1 with PKCE. You approve access in the Vybase Console; you do not need to paste a secret key into the AI client.

**Cursor:** add this to `~/.cursor/mcp.json` for all projects, or to `.cursor/mcp.json` in one project:

```json
{
  "mcpServers": {
    "vybase": {
      "url": "https://api.vybase.in/mcp"
    }
  }
}
```

**Claude:** open Settings → Connectors, add a custom connector, and paste the endpoint. Sign in and approve access.

**ChatGPT:** open Settings → Apps & Connectors and create a connector with the same endpoint. The exact menu name can vary by ChatGPT plan and workspace settings.

![Overview: Cursor, Claude, ChatGPT; Remote MCP; Vybase project; AI for Apps](https://blog.vybase.in/images/articles/vybase-remote-mcp-and-ai-for-apps-overview.png)

## What the assistant can do

The MCP server exposes more than 50 tools. These are some of the groups:

| Area | Example tools |
| --- | --- |
| Projects | `start_here`, `list_projects`, `create_project`, `project_overview` |
| Authentication | `enable_sign_in`, `add_redirect_url`, `set_site_url`, `auth_logs` |
| Database | `create_collection`, `set_collection_rules`, `query_documents`, `enable_sql`, `run_sql` |
| Branches | `list_branches`, `create_branch`, `merge_branch` |
| Storage | `create_bucket`, `list_storage` |
| Hosting and Android | `deploy_files`, `connect_github_repo`, `rollback`, `build_android_app` |
| Functions | `create_function`, `deploy_function`, `function_logs`, `add_function_trigger` |
| Email and diagnostics | `create_email_template`, `send_test_email`, `search_logs`, `security_check` |

Start a session by asking the assistant to call `start_here` or list your projects. Then give it a bounded task:

```text
In my Vybase project "Book Club", create a collection named reviews.
Set rules so signed-in users can read reviews and only the author can
create, update, or delete their own review. Show me the resulting rules
before changing anything else.
```

A more complete request can span several services:

```text
Create a branch of the Book Club project. On that branch, add a SQL
migration for a reading_lists table, keep the table server-only until
rules are defined, and report the migration you applied.
```

Branches are available on paid Vybase plans. On Free, use a separate test project.

## Control access and undo changes

MCP tools run as the person who connected the client, with that person's role. For CI or for a client that uses tokens, create a personal access token under Account → Access tokens. You can restrict it to one project, make it read-only, and set an expiry of 30 days, 90 days, one year, or never.

A read-only connection exposes only read tools. That is a good default when you want an assistant to investigate logs or inspect a schema without changing production.

```text
Cursor / Claude / ChatGPT
        |  OAuth consent or scoped token
        v
https://api.vybase.in/mcp
        |  checks the developer's role and token scope
        v
Vybase tools ---> database, auth, storage, hosting, functions
        |
        +----> activity record ---> undo supported changes (24 hours)
```

Changes made through the connector are recorded, and supported changes can be undone for 24 hours with `list_recent_ai_actions` and `undo_action`. Undo is not a substitute for backups: keep independent backups before destructive migrations. When you no longer use a client, remove it under Account → AI apps, or revoke its token under Account → Access tokens.

Treat content returned from your database as untrusted input to the model. A user-submitted record could contain text that tries to instruct the assistant. Review proposed changes, especially rule changes, deletions, and production deployments.

## Add AI to your own app

Putting a model-provider key in a web or mobile bundle exposes it to anyone who inspects the app. With AI for Apps, you save the key in Console → **AI for app**. Vybase stores it encrypted and proxies requests from signed-in users.

Supported providers are OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, DeepSeek, Mistral, and OpenAI-compatible services.

Configuration includes:

1. The provider key and a default model, written as `provider/model`.
2. Other models the app is allowed to request.
3. Per-user daily limits for requests and tokens. Defaults are 50 requests and 50,000 tokens.
4. A maximum answer length and a system prompt sent with every request.
5. Whether guest users may use AI.

Then install the JavaScript SDK and call it from the client:

```bash
npm install https://docs.vybase.in/downloads/vybase-js.tgz
```

```js
import { createClient } from "@vybase/js";

const zyv = createClient("https://api.vybase.in", "pk_REPLACE_ME");

const { data, error } = await zyv.ai.chat({
  messages: [
    { role: "user", content: "Summarize the benefits of database indexes." },
  ],
});

if (error) {
  console.error(error.code);
} else {
  console.log(data.content);
}
```

For a chat interface, stream the response:

```js
const output = document.querySelector("#answer");
output.textContent = "";

try {
  for await (const piece of zyv.ai.stream({
    messages: [{ role: "user", content: "Write a short welcome message." }],
  })) {
    output.textContent += piece;
  }
} catch (err) {
  console.error(err);
}
```

Use `textContent` rather than `innerHTML` when displaying model output, unless you sanitize the HTML. This avoids turning generated markup into executable content.

### Handle limits and errors

| Error | Meaning |
| --- | --- |
| `ai_not_enabled` | AI for Apps is not enabled for the project |
| `ai_model_not_allowed` | The requested model is not in the allowed list |
| `ai_user_limit` | The user reached their daily limit, which resets at midnight UTC |
| `ai_limit` | The project reached the plan's monthly request limit |
| `ai_provider_error` | The model provider returned an error |

| Plan | AI for Apps requests/month |
| --- | ---: |
| Free | 5,000 |
| Launch | 20,000 |
| Pro | 200,000 |
| Studio | 500,000 |

These are Vybase request limits. The AI provider separately bills you for model usage, and Vybase adds no charge for the model itself. A server calling with the secret key is not subject to the per-user limits, so apply your own checks if a server endpoint forwards user input.

Vybase logs each request for 30 days with the user, model, token counts, and timing. It stores the prompt and response text only if you enable text logging.

## Combine both in one workflow

You can ask a coding assistant connected through MCP to create a `support_tickets` collection and deploy a site, then use AI for Apps inside that site to summarize a customer's ticket. Keep the permissions separate: the assistant manages the project with developer credentials, while the app calls only the models and data allowed to the signed-in user.

The Console also includes Vybase AI, an assistant that uses the same management tools. Its availability depends on the plan; the Free plan does not include the Console AI chat.

Connect your editor using the [Vybase AI and MCP documentation](https://docs.vybase.in/ai-mcp), configure a model in the [Vybase Console](https://console.vybase.in), or learn more at [Vybase](https://vybase.in).

— Hamza Ali · Founder & CEO, Vybase Platforms
