# MailMind — AI Email Inbox Demo

A mobile-ready React progressive web application demonstrating a unified email inbox, provider abstractions and AI-assisted email workflows.

> **Demo scope:** This project uses synthetic messages and deterministic AI skills. It does not connect to real mailboxes or call live LLM APIs.

## Features

- Unified inbox with account switching, labels, search and message reading.
- Compose, reply, forward, archive and delete flows.
- Email summaries, priority classification and draft-reply demonstrations.
- Provider plugin interfaces for Gmail, Microsoft 365 and IMAP.
- Installable PWA shell with offline fallback.

## Architecture

```mermaid
flowchart LR
    UI[React PWA] --> Data[Demo email data]
    UI --> Skills[Deterministic AI skills]
    Data --> Plugins[Provider normalization contracts]
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for the implementation structure and proposed production integration.

## Run locally

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run lint
npm run test
npm run build
```

The repository also includes Playwright end-to-end tests (`npm run test:e2e`).

## Tech stack

React · Vite · JavaScript · Vitest · Playwright · PWA

## Production considerations

Real email provider integrations and LLM calls would need a secure backend, OAuth or encrypted credentials, permission controls, and server-side AI inference. The current implementation is a frontend prototype.
