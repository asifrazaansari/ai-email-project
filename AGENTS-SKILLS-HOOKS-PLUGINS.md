# Agents, Skills, Hooks, Plugins, and Workflow

## Agents

| Agent | Work handled |
| --- | --- |
| `orchestrator-agent` | Assignment audit, gap analysis, specs, and final verification. |
| `frontend-agent` | PWA shell, mobile UI, unified inbox, compose/reply/forward, archive/delete. |
| `provider-plugin-agent` | Gmail, Office 365, IMAP plugin contracts and normalized email shape. |
| `ai-skills-agent` | Summary, priority, search, and reply-draft behavior. |
| `test-agent` | Vitest unit/UI tests and Playwright workflow test. |

## Skills

| Skill | File | Behavior |
| --- | --- | --- |
| `summarizeEmail` | `src/aiAgent.js` | Produces a concise AI briefing for a selected email. |
| `prioritizeEmail` | `src/aiAgent.js` | Scores email as high, medium, or low with a reason. |
| `draftReply` | `src/aiAgent.js` | Generates a professional reply draft. |
| `searchEmails` | `src/aiAgent.js` | Searches sender, email, subject, body, labels, and provider. |
| `normalizeProviderEmail` | `src/providerPlugins.js` | Converts provider messages into one app schema. |

## Hooks

These are implemented as product events in the UI and documented as server hooks for production:

| Hook | Trigger | Current behavior | Production behavior |
| --- | --- | --- | --- |
| `on_email_opened` | User selects a message | Marks unread false and shows AI briefing | Fetch/cache summary server-side |
| `on_reply_initiated` | User clicks Draft reply | Generates draft and opens composer | Server-side Claude draft with tone context |
| `on_archive` | User clicks Archive | Moves message to archive view | Call provider archive endpoint |
| `on_delete` | User clicks Delete | Moves message to trash view | Call provider delete/trash endpoint |
| `on_send` | User sends composer | Shows sent confirmation | Route via Gmail API, Graph, or SMTP |

## Plugins

| Plugin | Auth | Capabilities |
| --- | --- | --- |
| `GmailPlugin` | OAuth2 PKCE | Sync, send, archive, delete, labels. |
| `M365Plugin` | Microsoft OAuth2 | Sync, send, archive, delete, categories. |
| `IMAPPlugin` | Encrypted app password | Yahoo/AOL/custom sync, SMTP send, folders. |

## Claude Code Workflow Writeup

1. Audited the assignment against the repo and found a standalone component plus docs, but no
   runnable app, package manifest, tests, specs, or PWA scaffold.
2. Converted the work into a Vite React PWA with manifest, service worker, Vercel config, and a
   mobile-ready layout.
3. Preserved the AI-first direction while replacing unsafe browser-side API calls with deterministic
   local skills and documented server-side production boundaries.
4. Added provider plugin contracts for Gmail, Office 365, and IMAP.
5. Added automated tests for AI skills, provider normalization, UI workflow, archive behavior, and
   a Playwright e2e path.
6. Rewrote the deliverable docs so they match what the repo actually ships and what still belongs
   in production hardening.

## Deliverables Checklist

- `CLAUDE.md`: included.
- One-page architecture doc: `ARCHITECTURE.md`.
- Agents/skills/hooks/plugins list: this file.
- Short workflow writeup: this file.
- Automated tests: Vitest and Playwright config/tests included.
- Live Vercel URL: deploy this repo to Vercel and add the resulting URL to your reply.
