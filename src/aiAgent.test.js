import { describe, expect, it } from "vitest";
import { draftReply, prioritizeEmail, searchEmails, summarizeEmail } from "./aiAgent.js";
import { seedEmails } from "./data.js";

describe("aiAgent skills", () => {
  it("prioritizes assignment emails as high", () => {
    expect(prioritizeEmail(seedEmails[0])).toMatchObject({ priority: "high" });
  });

  it("summarizes the assignment with deliverables", () => {
    expect(summarizeEmail(seedEmails[0])).toContain("Vercel URL");
  });

  it("drafts a deliverables reply", () => {
    const draft = draftReply(seedEmails[0]);
    expect(draft).toContain("Hi Taj");
    expect(draft).toContain("CLAUDE.md");
  });

  it("searches across provider, labels, body, and subject", () => {
    expect(searchEmails(seedEmails, "Yahoo")).toHaveLength(1);
    expect(searchEmails(seedEmails, "assignment")).toHaveLength(1);
    expect(searchEmails(seedEmails, "security")).toHaveLength(1);
  });
});
