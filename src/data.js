export const accounts = [
  { id: "all", name: "Unified Inbox", email: "All accounts", provider: "All", color: "#111827" },
  { id: "gmail", name: "Work Gmail", email: "asif.ansari@gmail.com", provider: "Gmail", color: "#dc2626" },
  { id: "m365", name: "Office 365", email: "asif@hippoinnovations.in", provider: "Office 365", color: "#2563eb" },
  { id: "yahoo", name: "Yahoo IMAP", email: "asif.raza@yahoo.com", provider: "IMAP", color: "#7c3aed" },
  { id: "aol", name: "AOL IMAP", email: "asif.mail@aol.com", provider: "IMAP", color: "#0891b2" }
];

export const seedEmails = [
  {
    id: "aptask-assignment",
    accountId: "m365",
    provider: "Office 365",
    folder: "inbox",
    unread: true,
    archived: false,
    deleted: false,
    from: "Taj Haslani",
    fromEmail: "taj@aptask.com",
    to: "asif@hippoinnovations.in",
    subject: "Assignment: AI-First Email Client",
    preview: "We're not reviewing resumes. We're evaluating what you can ship with Claude Code and agentic workflows.",
    body:
      "Hi Asif,\n\nWe're not reviewing resumes. We're evaluating what you can ship with Claude Code and agentic workflows.\n\nAssignment: build an AI-first universal email client as a mobile-ready PWA. Email only, no contacts/tasks/notes/calendar. Must support Gmail, Office 365, and IMAP (Yahoo, AOL) with a unified inbox, account switching, compose/reply/forward, search, labels, archive/delete, plus AI summaries, reply drafts, and prioritization.\n\nBuild it with Claude Code CLI, multi-agent workflow, Agent OS methodology, CLAUDE.md, specs-driven dev, skills/hooks/plugins, and automated tests.\n\nDeliverables: live Vercel URL, CLAUDE.md, one-page architecture doc, list of agents/skills/hooks/plugins, short workflow writeup. Judged on product quality, AI-first thinking, UI/UX, architecture, Claude Code discipline, and testing.\n\nReply with all deliverables when done.\n\nhttps://aptask.breezy.hr/q/13dd177eb2fc\n\nThank you,\nTaj",
    time: "10:42 AM",
    labels: ["important", "assignment"],
    ai: { priority: "high", reason: "Requires a build, tests, deployment, and a reply with deliverables." }
  },
  {
    id: "gmail-design",
    accountId: "gmail",
    provider: "Gmail",
    folder: "inbox",
    unread: true,
    archived: false,
    deleted: false,
    from: "Maya Chen",
    fromEmail: "maya@northstar.design",
    to: "asif.ansari@gmail.com",
    subject: "Homepage copy review",
    preview: "Can you review the revised onboarding copy before the design handoff?",
    body:
      "Can you review the revised onboarding copy before the design handoff? The team wants a final read by 3 PM so we can ship the update tomorrow morning.",
    time: "9:18 AM",
    labels: ["work"],
    ai: { priority: "medium", reason: "Time-sensitive but limited scope." }
  },
  {
    id: "yahoo-receipt",
    accountId: "yahoo",
    provider: "IMAP",
    folder: "inbox",
    unread: false,
    archived: false,
    deleted: false,
    from: "Vercel",
    fromEmail: "notifications@vercel.com",
    to: "asif.raza@yahoo.com",
    subject: "Deployment ready: MailMind",
    preview: "Your Vercel deployment finished successfully.",
    body:
      "Your deployment is live.\n\nProject: mailmind-pwa\nStatus: Ready\nBuild time: 38s\nFunctions: 0\n\nView it from your Vercel dashboard.",
    time: "Yesterday",
    labels: ["deployments"],
    ai: { priority: "low", reason: "Informational deployment notification." }
  },
  {
    id: "aol-family",
    accountId: "aol",
    provider: "IMAP",
    folder: "inbox",
    unread: false,
    archived: false,
    deleted: false,
    from: "AOL Support",
    fromEmail: "support@aol.com",
    to: "asif.mail@aol.com",
    subject: "Security alert for your account",
    preview: "A new sign-in was detected from Chrome on Windows.",
    body:
      "A new sign-in was detected from Chrome on Windows. If this was you, no action is needed. If you do not recognize this activity, reset your password and review connected apps.",
    time: "Mon",
    labels: ["security"],
    ai: { priority: "high", reason: "Security alerts should be reviewed promptly." }
  }
];
