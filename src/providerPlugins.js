export const providerPlugins = {
  gmail: {
    name: "GmailPlugin",
    auth: "OAuth2 PKCE",
    capabilities: ["sync", "send", "archive", "delete", "labels"]
  },
  m365: {
    name: "M365Plugin",
    auth: "Microsoft Identity Platform OAuth2",
    capabilities: ["sync", "send", "archive", "delete", "categories"]
  },
  imap: {
    name: "IMAPPlugin",
    auth: "Encrypted app password",
    capabilities: ["sync", "smtp-send", "archive", "delete", "folders"]
  }
};

export function normalizeProviderEmail(raw, provider) {
  return {
    id: raw.id,
    accountId: raw.accountId,
    provider,
    folder: raw.folder || "inbox",
    unread: Boolean(raw.unread),
    archived: Boolean(raw.archived),
    deleted: Boolean(raw.deleted),
    from: raw.from,
    fromEmail: raw.fromEmail,
    to: raw.to,
    subject: raw.subject || "(no subject)",
    preview: raw.preview || raw.body?.slice(0, 120) || "",
    body: raw.body || "",
    time: raw.time || "",
    labels: raw.labels || []
  };
}
