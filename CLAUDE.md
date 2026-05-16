# CLAUDE.md - MailMind

This is the operating guide for Claude Code and agentic work on MailMind.

## Mission

Build an AI-first universal email client as a mobile-ready PWA. Scope is email only: no contacts,
tasks, notes, or calendar. The product must support Gmail, Office 365, and IMAP providers such as
Yahoo and AOL through a unified inbox and provider adapter boundary.

## Current Stack

- React 18 + Vite PWA
- Local demo data for product evaluation
- Provider adapter contracts for Gmail, Microsoft 365, and IMAP
- Deterministic local AI skills for summaries, priority scoring, search, and reply drafts
- Vitest unit/UI tests and Playwright e2e tests
- Vercel-ready static deployment

## Agent OS Methodology

Agents work from specs in `specs/` and keep changes bounded.

| Agent | Responsibility |
| --- | --- |
| `orchestrator-agent` | Reads specs, decomposes work, coordinates implementation and verification. |
| `frontend-agent` | Owns React PWA UI, responsive behavior, accessibility, and offline shell. |
| `provider-plugin-agent` | Owns Gmail, Office 365, and IMAP adapter contracts and normalization. |
| `ai-skills-agent` | Owns summarize, prioritize, search, and draft-reply skill behavior. |
| `test-agent` | Owns Vitest, Playwright, and regression coverage for required workflows. |

## Specs-Driven Rules

1. Read the relevant spec before changing behavior.
2. Keep every feature tied to an acceptance criterion.
3. Add or update tests when changing inbox, account, search, compose, provider, or AI behavior.
4. Keep secrets out of the browser. Production AI/provider calls must go through a backend or serverless API.
5. Do not add contacts, tasks, notes, or calendar features.

## Product Requirements

- Unified inbox across Gmail, Office 365, Yahoo IMAP, and AOL IMAP.
- Account switching with account/provider visibility.
- Compose, reply, forward, archive, delete.
- Search by sender, subject, body, labels, and provider.
- Labels and label filtering.
- AI summary, AI reply draft, and AI priority reason.
- Mobile-ready PWA with manifest and service worker.
- Automated tests for provider contracts, AI skills, UI flows, and e2e workflow.

## Commands

```bash
npm install
npm run dev
npm run test:unit
npm run build
npm run test:e2e
```

## Deployment

Deploy to Vercel as a Vite project. The project uses `vercel.json`, builds with
`npm run build`, and outputs `dist`.
