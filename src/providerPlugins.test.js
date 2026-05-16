import { describe, expect, it } from "vitest";
import { normalizeProviderEmail, providerPlugins } from "./providerPlugins.js";

describe("provider plugin contracts", () => {
  it("defines Gmail, Microsoft 365, and IMAP adapters", () => {
    expect(providerPlugins.gmail.capabilities).toContain("labels");
    expect(providerPlugins.m365.auth).toContain("OAuth2");
    expect(providerPlugins.imap.capabilities).toContain("smtp-send");
  });

  it("normalizes provider messages to the app email shape", () => {
    const normalized = normalizeProviderEmail(
      {
        id: "1",
        accountId: "gmail",
        from: "Sender",
        fromEmail: "sender@example.com",
        to: "asif@example.com",
        subject: "",
        body: "Hello from Gmail",
        unread: true
      },
      "Gmail"
    );

    expect(normalized).toMatchObject({
      id: "1",
      provider: "Gmail",
      folder: "inbox",
      subject: "(no subject)",
      unread: true
    });
    expect(normalized.preview).toBe("Hello from Gmail");
  });
});
