# MailMind Architecture

MailMind is a mobile-ready PWA for a universal AI email inbox. The current repo is a front-end
demo with production-shaped boundaries: provider plugins normalize mail into one schema, AI skills
enrich messages, and the React PWA exposes the complete core email workflow.

## Layers

| Layer | Files | Purpose |
| --- | --- | --- |
| PWA shell | `index.html`, `public/manifest.webmanifest`, `public/sw.js` | Installable app shell and offline fallback. |
| UI | `src/App.jsx`, `src/styles.css` | Unified inbox, account switching, search, labels, reader, compose/reply/forward. |
| Data | `src/data.js` | Demo Gmail, Office 365, Yahoo IMAP, and AOL IMAP messages. |
| AI skills | `src/aiAgent.js` | Deterministic summary, priority, search, and draft generation for evaluation. |
| Provider plugins | `src/providerPlugins.js` | Gmail, M365, and IMAP capability contracts plus normalization. |
| Tests | `src/*.test.*`, `tests/e2e/` | Unit, UI, and e2e coverage. |

## Production Path

The browser should never store OAuth client secrets, IMAP passwords, or Anthropic API keys. In
production the provider and AI layers move behind serverless API routes or a backend service:

1. Frontend requests mailbox data from `/api/accounts/:id/messages`.
2. Gmail uses OAuth2 PKCE and Gmail API.
3. Office 365 uses Microsoft Identity Platform and Microsoft Graph.
4. Yahoo/AOL/custom IMAP use encrypted credentials and SMTP for sending.
5. Messages normalize into one `EmailThread` shape.
6. AI skills run server-side, cache outputs, and return summary, priority, and draft data.

## Email Schema

```ts
type EmailThread = {
  id: string;
  accountId: string;
  provider: "Gmail" | "Office 365" | "IMAP";
  folder: "inbox" | "archive" | "trash";
  unread: boolean;
  archived: boolean;
  deleted: boolean;
  from: string;
  fromEmail: string;
  to: string;
  subject: string;
  preview: string;
  body: string;
  labels: string[];
  ai?: {
    summary?: string;
    priority?: "high" | "medium" | "low";
    reason?: string;
    draft?: string;
  };
};
```

## AI-First UX

The AI panel is part of the reader, not a hidden add-on. Every selected message shows a briefing,
priority badge, reason, and a draft-reply action. The demo uses deterministic skills so tests and
reviews are stable; the same interface can call Claude server-side in production.
