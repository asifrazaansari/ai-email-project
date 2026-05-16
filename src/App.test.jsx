import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App.jsx";

describe("MailMind PWA", () => {
  it("renders the unified inbox and provider badges", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /unified inbox/i })).toBeInTheDocument();
    expect(screen.getAllByText("Gmail").length).toBeGreaterThan(0);
    expect(screen.getAllByText("IMAP").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Office 365").length).toBeGreaterThan(0);
  });

  it("filters by search query", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText(/search sender/i), "security");
    expect(screen.getByText("Security alert for your account")).toBeInTheDocument();
    expect(screen.queryByText("Homepage copy review")).not.toBeInTheDocument();
  });

  it("opens a reply composer with an AI draft", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /draft reply/i }));
    expect(screen.getByRole("dialog", { name: /compose email/i })).toBeInTheDocument();
    expect(screen.getByDisplayValue(/Hi Taj/i)).toBeInTheDocument();
  });

  it("archives the selected email", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole("button", { name: /archive/i }).at(-1));
    expect(screen.getByText("Archived")).toBeInTheDocument();
  });
});
