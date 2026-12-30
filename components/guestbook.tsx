"use client";

import { Mail } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

type Note = { id: string; note: string; name: string; pending?: boolean };

export function Guestbook({ endpoint, local }: { endpoint: string; local: boolean }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [state, setState] = useState<"loading" | "offline" | "ready">(endpoint ? "loading" : "offline");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);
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
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    let mounted = true;
    setState("loading");
    fetch(endpoint, { headers: local && receipt.current ? { "X-Note-Receipt": receipt.current } : {}, signal: controller.signal, cache: "no-store" })
      .then(async res => {
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (!Array.isArray(data.notes)) throw new Error();
        if (mounted) { setNotes(data.notes); setState("ready"); }
      }).catch(() => { if (mounted) setState("offline"); })
      .finally(() => clearTimeout(timer));
    return () => { mounted = false; controller.abort(); clearTimeout(timer); };
  }, [endpoint, attempt, receiptKey, local]);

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
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...receiptHeaders() },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(15000),
      });
      if (res.status === (local ? 202 : 201)) {
        const { pending, item, receipt: token } = await res.json();
        if (!item?.id || !item.note) throw new Error();
        if (local) {
          if (pending !== true || !token) throw new Error();
          receipt.current = token;
          try { sessionStorage.setItem(receiptKey, token); } catch { /* Keep the in-memory receipt. */ }
        }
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
    finally { setBusy(false); }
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
    {endpoint && state === "offline" && <button className="outlined" onClick={() => setAttempt(n => n+1)}>Try again</button>}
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
