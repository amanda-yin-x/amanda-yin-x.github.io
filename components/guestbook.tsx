"use client";

import { Mail } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

type Note = { id: string; note: string; name: string; pending?: boolean };

type GuestbookProps = { endpoint: string; backup?: string; local: boolean };

export function Guestbook({ endpoint, backup, local }: GuestbookProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [state, setState] = useState<"loading" | "offline" | "ready">(endpoint ? "loading" : "offline");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const revision = useRef(0);
  const connected = useRef(endpoint);
  const receipt = useRef("");
  const latest = useRef<string | null>(null);
  const receiptKey = "ayin:note-receipt:" + endpoint;

  function receiptHeaders(): Record<string, string> {
    return local && receipt.current ? { "X-Note-Receipt": receipt.current } : {};
  }

  useEffect(() => {
    if (!endpoint) return;
    // Keep only the opaque receipt, never the submitted name or text, in tab storage.
    if (local) {
      try { receipt.current = sessionStorage.getItem(receiptKey) || ""; } catch { /* Storage disabled */ }
    }
    const before = revision.current;
    const first = connected.current;
    const alternate = backup && (first === endpoint ? backup : endpoint);
    const controller = new AbortController();
    let retry: ReturnType<typeof setTimeout>;
    let startedBackup = false;
    let outstanding = 0;

    // Give the direct route a head start. A slow read can still finish if the
    // other network path is unavailable. Only a successful read selects a route.
    function tryAlternate() {
      if (!alternate || startedBackup || controller.signal.aborted) return;
      startedBackup = true;
      void read(alternate);
    }
    async function read(url: string, canRetry = false) {
      outstanding++;
      try {
        const response = await fetch(url, {
          headers: local && receipt.current ? { "X-Note-Receipt": receipt.current } : {},
          signal: controller.signal, cache: "no-store",
        });
        if (!response.ok) {
          if (response.status < 500) canRetry = false;
          throw new Error();
        }
        const data = await response.json();
        if (!Array.isArray(data.notes)) throw new Error();
        if (controller.signal.aborted) return;
        controller.abort();
        if (revision.current === before) {
          connected.current = url;
          setNotes(data.notes);
          setState("ready");
        }
      } catch {
        if (controller.signal.aborted) return;
        if (alternate) tryAlternate();
        else if (canRetry) {
          retry = setTimeout(() => read(url), 1000);
          return;
        }
        if (outstanding === 1) markOffline();
      } finally {
        outstanding--;
      }
    }
    function markOffline() {
      if (controller.signal.aborted) return;
      controller.abort();
      setState(previous => previous === "ready" ? previous : "offline");
    }
    const deadline = setTimeout(markOffline, 20000);
    if (alternate) retry = setTimeout(tryAlternate, 3500);
    void read(first, true);
    return () => {
      controller.abort();
      clearTimeout(retry);
      clearTimeout(deadline);
    };
  }, [endpoint, backup, attempt, receiptKey, local]);

  useEffect(() => {
    function refresh() {
      if (!document.hidden) setAttempt(value => value + 1);
    }
    window.addEventListener("online", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.removeEventListener("online", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  useEffect(() => {
    if (!latest.current) return;
    const element = document.getElementById("note-" + latest.current);
    latest.current = null;
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ block: "nearest" });
  }, [notes]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || state !== "ready") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!String(data.get("note")).trim()) {
      setMessage("Please write a note first.");
      return;
    }
    setBusy(true);
    setMessage("");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      // Never replay a write. A timeout can occur after Neon has saved it.
      const res = await fetch(connected.current, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...receiptHeaders() },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: controller.signal,
      });
      if (res.status === (local ? 202 : 201)) {
        const { pending, item, receipt: token } = await res.json();
        if (!item?.id || !item.note) throw new Error();
        if (local) {
          if (pending !== true || !token) throw new Error();
          receipt.current = token;
          try { sessionStorage.setItem(receiptKey, token); } catch { /* Keep the in-memory receipt. */ }
        }
        revision.current += 1;
        latest.current = item.id;
        setNotes(previous => [{ ...item, pending: local }, ...previous.filter(n => n.id !== item.id)]);
        form.reset();
        setMessage("Sent!");
      } else if (res.status === 429) {
        setMessage("That note was already sent, or too many notes came in at once. Please try again later.");
      } else if (res.status === 400) {
        setMessage("Please check the length of your note and leave out web links.");
      } else {
        setMessage("The guestbook couldn’t accept this note. Please try again later.");
      }
    } catch { setMessage("I couldn’t confirm receipt. Your note is still here."); }
    finally { clearTimeout(timer); setBusy(false); }
  }

  return <>
    <p className="quiet" id="privacy">{local ? "This preview saves notes on this Mac." : "Your note and any name you include will be public as soon as you send them."} Please leave out sensitive information.</p>
    <form onSubmit={send} aria-describedby="privacy" className="guestbook">
      <fieldset disabled={busy || state !== "ready"}>
        <label>Note <small>Up to 280 characters</small>
          <textarea name="note" rows={4} maxLength={280} required />
        </label>
        <label>Name <small>Optional</small>
          <input name="name" maxLength={40} autoComplete="given-name" />
        </label>
        <div className="sr-only" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave empty" /></div>
        <button className="outlined" type="submit"><Mail size={16} strokeWidth={1.5} aria-hidden /> Send!</button>
      </fieldset>
      <p role="status">{state === "loading" ? "Opening the guestbook…" : state === "offline" ?
        "The guestbook is unavailable right now." : busy ? "Sending…" : message}</p>
    </form>
    {endpoint && state === "offline" && <button className="outlined" onClick={() => { setState("loading"); setAttempt(n => n+1); }}>Try again</button>}
    {state === "ready" && <section>
      <h2>Notes</h2>
      {!notes.length && <p className="quiet">No notes yet.</p>}
      {notes.map(item => <figure key={item.id} id={"note-" + item.id} className="guest-note" tabIndex={-1}>
        <blockquote dir="auto">{item.note}</blockquote>
        {item.name && <figcaption dir="auto">{item.name}</figcaption>}
        {item.pending && <small>Only you and Amanda can see this for now.</small>}
      </figure>)}
    </section>}
  </>;
}
