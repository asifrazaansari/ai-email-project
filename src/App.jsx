import { useMemo, useState } from "react";
import {
  Archive,
  Bot,
  Check,
  ChevronLeft,
  Forward,
  Inbox,
  Mail,
  Menu,
  Pencil,
  Reply,
  Search,
  Send,
  Sparkles,
  Tag,
  Trash2,
  X
} from "lucide-react";
import { accounts, seedEmails } from "./data.js";
import { draftReply, prioritizeEmail, searchEmails, summarizeEmail } from "./aiAgent.js";

const folders = [
  { id: "inbox", label: "Inbox", icon: Inbox },
  { id: "archive", label: "Archive", icon: Archive },
  { id: "trash", label: "Trash", icon: Trash2 }
];

function PriorityBadge({ level }) {
  return <span className={`priority priority-${level}`}>{level}</span>;
}

function Composer({ mode, activeAccount, email, draft, onClose, onSend }) {
  const fromAccount = accounts.find((account) => account.id === activeAccount) || accounts[1];
  const [to, setTo] = useState(mode === "reply" && email ? email.fromEmail : "");
  const [subject, setSubject] = useState(
    mode === "reply" && email ? `Re: ${email.subject}` : mode === "forward" && email ? `Fwd: ${email.subject}` : ""
  );
  const [body, setBody] = useState(
    draft || (mode === "forward" && email ? `\n\nForwarded message\nFrom: ${email.from}\n\n${email.body}` : "")
  );

  return (
    <div className="modal" role="dialog" aria-label="Compose email">
      <section className="composer">
        <header className="composer-header">
          <strong>{mode === "reply" ? "Reply" : mode === "forward" ? "Forward" : "New message"}</strong>
          <button className="icon-button" type="button" aria-label="Close composer" onClick={onClose}>
            <X size={18} />
          </button>
        </header>
        <label>
          <span>To</span>
          <input value={to} onChange={(event) => setTo(event.target.value)} placeholder="recipient@example.com" />
        </label>
        <label>
          <span>Subject</span>
          <input value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Subject" />
        </label>
        <textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Write your email..." />
        <footer className="composer-footer">
          <button className="primary-button" disabled={!to || !subject} onClick={() => onSend({ to, subject, body })}>
            <Send size={16} /> Send
          </button>
          <span>From {fromAccount.email === "All accounts" ? accounts[1].email : fromAccount.email}</span>
        </footer>
      </section>
    </div>
  );
}

export function App() {
  const [emails, setEmails] = useState(seedEmails);
  const [activeAccount, setActiveAccount] = useState("all");
  const [activeFolder, setActiveFolder] = useState("inbox");
  const [query, setQuery] = useState("");
  const [label, setLabel] = useState("all");
  const [selectedId, setSelectedId] = useState(seedEmails[0].id);
  const [composer, setComposer] = useState(null);
  const [toast, setToast] = useState("");
  const [mobileDetail, setMobileDetail] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const labels = useMemo(() => ["all", ...Array.from(new Set(emails.flatMap((email) => email.labels)))], [emails]);

  const visibleEmails = useMemo(() => {
    const foldered = emails.filter((email) => {
      if (activeFolder === "archive") return email.archived && !email.deleted;
      if (activeFolder === "trash") return email.deleted;
      return !email.archived && !email.deleted;
    });
    const scoped = activeAccount === "all" ? foldered : foldered.filter((email) => email.accountId === activeAccount);
    const labelled = label === "all" ? scoped : scoped.filter((email) => email.labels.includes(label));
    return searchEmails(labelled, query);
  }, [activeAccount, activeFolder, emails, label, query]);

  const selectedEmail = emails.find((email) => email.id === selectedId) || visibleEmails[0];
  const unreadCount = emails.filter((email) => email.unread && !email.archived && !email.deleted).length;

  function flash(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 1800);
  }

  function selectEmail(email) {
    setSelectedId(email.id);
    setMobileDetail(true);
    setEmails((current) => current.map((item) => (item.id === email.id ? { ...item, unread: false } : item)));
  }

  function updateEmail(id, patch, message) {
    setEmails((current) => current.map((email) => (email.id === id ? { ...email, ...patch } : email)));
    setMobileDetail(false);
    flash(message);
  }

  function runAnalysis(email) {
    const priority = prioritizeEmail(email);
    setEmails((current) =>
      current.map((item) =>
        item.id === email.id ? { ...item, ai: { ...item.ai, ...priority, summary: summarizeEmail(item) } } : item
      )
    );
  }

  function ensureDraft(email) {
    const draft = email.ai?.draft || draftReply(email);
    setEmails((current) =>
      current.map((item) => (item.id === email.id ? { ...item, ai: { ...item.ai, draft } } : item))
    );
    return draft;
  }

  return (
    <div className="app-shell">
      <aside className={sidebarOpen ? "sidebar sidebar-open" : "sidebar"}>
        <div className="brand">
          <div className="brand-mark"><Mail size={18} /></div>
          <div>
            <strong>MailMind</strong>
            <span>AI universal email</span>
          </div>
        </div>
        <button className="compose-button" onClick={() => setComposer({ mode: "new" })}>
          <Pencil size={17} /> Compose
        </button>
        <section>
          <h2>Accounts</h2>
          {accounts.map((account) => (
            <button
              className={activeAccount === account.id ? "nav-item active" : "nav-item"}
              key={account.id}
              onClick={() => {
                setActiveAccount(account.id);
                setSidebarOpen(false);
              }}
            >
              <span className="account-dot" style={{ backgroundColor: account.color }} />
              <span>
                {account.name}
                <small>{account.provider}</small>
              </span>
            </button>
          ))}
        </section>
        <section>
          <h2>Folders</h2>
          {folders.map(({ id, label: folderLabel, icon: Icon }) => (
            <button className={activeFolder === id ? "nav-item active" : "nav-item"} key={id} onClick={() => setActiveFolder(id)}>
              <Icon size={16} />
              {folderLabel}
              {id === "inbox" && unreadCount > 0 ? <b>{unreadCount}</b> : null}
            </button>
          ))}
        </section>
      </aside>

      <main className="mail-layout">
        <section className={mobileDetail ? "message-list hidden-mobile" : "message-list"}>
          <header className="list-header">
            <button className="icon-button mobile-only" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
            <div>
              <h1>{activeFolder === "inbox" ? "Unified inbox" : activeFolder}</h1>
              <p>{visibleEmails.length} messages across Gmail, Office 365, Yahoo, and AOL IMAP</p>
            </div>
          </header>
          <div className="search-row">
            <Search size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sender, subject, body, label..." />
          </div>
          <div className="label-row" aria-label="Label filters">
            {labels.map((item) => (
              <button className={label === item ? "chip selected" : "chip"} key={item} onClick={() => setLabel(item)}>
                <Tag size={13} /> {item}
              </button>
            ))}
          </div>
          <div className="email-list" aria-label="Email list">
            {visibleEmails.map((email) => (
              <button className={selectedEmail?.id === email.id ? "email-card active" : "email-card"} key={email.id} onClick={() => selectEmail(email)}>
                <span className="email-topline">
                  <strong>{email.from}</strong>
                  <small>{email.time}</small>
                </span>
                <span className="subject">{email.subject}</span>
                <span className="preview">{email.preview}</span>
                <span className="email-meta">
                  <span>{email.provider}</span>
                  <PriorityBadge level={email.ai?.priority || "low"} />
                  {email.unread ? <span className="unread">Unread</span> : null}
                </span>
              </button>
            ))}
            {visibleEmails.length === 0 ? <p className="empty">No messages match this view.</p> : null}
          </div>
        </section>

        <section className={mobileDetail ? "reader reader-mobile" : "reader"}>
          {selectedEmail ? (
            <>
              <button className="back-button mobile-only" onClick={() => setMobileDetail(false)}>
                <ChevronLeft size={16} /> Inbox
              </button>
              <header className="reader-header">
                <div>
                  <h2>{selectedEmail.subject}</h2>
                  <p>
                    {selectedEmail.from} &lt;{selectedEmail.fromEmail}&gt; to {selectedEmail.to}
                  </p>
                </div>
                <div className="reader-actions">
                  <button onClick={() => setComposer({ mode: "reply", email: selectedEmail, draft: selectedEmail.ai?.draft })}>
                    <Reply size={16} /> Reply
                  </button>
                  <button onClick={() => setComposer({ mode: "forward", email: selectedEmail })}>
                    <Forward size={16} /> Forward
                  </button>
                  <button onClick={() => updateEmail(selectedEmail.id, { archived: true }, "Archived")}>
                    <Archive size={16} /> Archive
                  </button>
                  <button onClick={() => updateEmail(selectedEmail.id, { deleted: true }, "Moved to trash")}>
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </header>

              <section className="ai-panel">
                <div>
                  <Sparkles size={18} />
                  <strong>AI briefing</strong>
                  <PriorityBadge level={selectedEmail.ai?.priority || "low"} />
                </div>
                <p>{selectedEmail.ai?.summary || summarizeEmail(selectedEmail)}</p>
                <small>{selectedEmail.ai?.reason || prioritizeEmail(selectedEmail).reason}</small>
                <div className="ai-actions">
                  <button onClick={() => runAnalysis(selectedEmail)}>
                    <Bot size={16} /> Re-analyze
                  </button>
                  <button
                    onClick={() =>
                      setComposer({ mode: "reply", email: selectedEmail, draft: ensureDraft(selectedEmail) })
                    }
                  >
                    <Sparkles size={16} /> Draft reply
                  </button>
                </div>
              </section>

              <article className="email-body">
                {selectedEmail.body.split("\n").map((line, index) => (
                  <p key={`${selectedEmail.id}-${index}`}>{line || "\u00a0"}</p>
                ))}
              </article>
            </>
          ) : (
            <div className="empty-reader">Select a message</div>
          )}
        </section>
      </main>

      <nav className="bottom-nav">
        <button onClick={() => setSidebarOpen(true)}><Menu size={18} /> Menu</button>
        <button onClick={() => setMobileDetail(false)}><Inbox size={18} /> Inbox</button>
        <button onClick={() => setComposer({ mode: "new" })}><Pencil size={18} /> Compose</button>
      </nav>

      {composer ? (
        <Composer
          {...composer}
          activeAccount={activeAccount}
          onClose={() => setComposer(null)}
          onSend={() => {
            setComposer(null);
            flash("Sent");
          }}
        />
      ) : null}
      {toast ? (
        <div className="toast">
          <Check size={16} /> {toast}
        </div>
      ) : null}
    </div>
  );
}
