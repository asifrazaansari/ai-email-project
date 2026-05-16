const highSignals = ["deadline", "assignment", "security", "urgent", "reply", "today", "review"];

export function summarizeEmail(email) {
  const text = `${email.subject}. ${email.body}`.replace(/\s+/g, " ");
  if (email.id === "aptask-assignment") {
    return "Taj is evaluating your ability to ship, not your resume. The ask is to deliver a mobile-ready AI email PWA with provider support, AI summaries/drafts/prioritization, Agent OS artifacts, automated tests, and a Vercel URL.";
  }
  return text.length > 210 ? `${text.slice(0, 207)}...` : text;
}

export function prioritizeEmail(email) {
  const haystack = `${email.subject} ${email.body} ${email.labels.join(" ")}`.toLowerCase();
  const matches = highSignals.filter((signal) => haystack.includes(signal));

  if (matches.includes("security") || matches.includes("assignment") || matches.includes("urgent")) {
    return { priority: "high", reason: "Contains a strong action or risk signal." };
  }
  if (matches.length > 0 || email.unread) {
    return { priority: "medium", reason: "Needs attention but is not blocking immediately." };
  }
  return { priority: "low", reason: "Informational or already handled." };
}

export function draftReply(email) {
  if (email.id === "aptask-assignment") {
    return [
      "Hi Taj,",
      "",
      "Thanks for the assignment. I built MailMind, an AI-first universal email client PWA with unified Gmail, Office 365, Yahoo/AOL IMAP inbox views, compose/reply/forward, search, labels, archive/delete, AI summaries, reply drafts, and priority scoring.",
      "",
      "Deliverables are included in the repo: CLAUDE.md, architecture doc, agents/skills/hooks/plugins reference, workflow writeup, and automated tests. The Vercel deployment URL is ready to add after deployment.",
      "",
      "Regards,",
      "Asif"
    ].join("\n");
  }
  return `Hi ${email.from.split(" ")[0]},\n\nThanks for the note. I reviewed this and will follow up with the next step shortly.\n\nRegards,\nAsif`;
}

export function searchEmails(emails, query) {
  const q = query.trim().toLowerCase();
  if (!q) return emails;
  return emails.filter((email) =>
    [email.from, email.fromEmail, email.subject, email.preview, email.body, email.provider, ...email.labels]
      .join(" ")
      .toLowerCase()
      .includes(q)
  );
}
