"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { introductions } from "@/lib/introductions";
import { happiness, links } from "@/lib/links";

export function Lake({src, alt}: {src: string; alt: string}) {
  const [open, setOpen] = useState(false);
  const crane = useRef<HTMLButtonElement>(null);
  const lake = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: Event) {
      const target = event.target;
      if (!(target instanceof Node) || !lake.current || lake.current.contains(target)) return;
      // On iOS a tap on the link can focus <main> before dispatching the click.
      if (event.type === "focusin" && target.contains(lake.current)) return;
      setOpen(false);
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, [open]);

  return (
    <div ref={lake} className="lake" onKeyDown={e => {
      if (e.key === "Escape" && open) { setOpen(false); crane.current?.focus(); }
    }}>
      <Link className="painting" href="/fun-stuff/mountain-lake" aria-label="View the original mountain lake watercolor">
        <Image src={src} alt={alt} width={1050} height={1400} priority />
        <Image className="lake-wash" src="/art/watercolor-mountain-lake-home.jpg"
          alt="" width={1086} height={1448} priority />
      </Link>
      <button className="crane" ref={crane} aria-label={open ? "Fold the paper crane" : "Unfold the paper crane"}
        aria-expanded={open} aria-controls="fold" onClick={event => {
          event.currentTarget.focus({ preventScroll: true });
          setOpen(!open);
        }}>
        <svg viewBox="0 0 48 38" fill="#fffdf1" stroke="#34352e" strokeWidth=".9" strokeLinejoin="round" aria-hidden>
          <path d="M5 32q20-5 38-1l-8 2-15 1Z" fill="#124659" fillOpacity=".56" stroke="none"/>
          <path d="m2 15 6-6 11 12 8 2 19-13-17 18-9 1L8 13z"/>
          <path d="m11 2 14 9 3 12-9-2z" fill="#f2a660"/>
          <path d="m18 24 15-21-5 23-8 3z"/>
          <path d="m33 3-10 22 5 1-8 3 3-4" fill="#ffc564"/>
          <path d="m12 4 11 11 4 6-6-1Z" fill="url(#pen-shade)" stroke="none"/>
          <path d="m27 23 5-3 6-3-7 8-5 2Z" fill="#e56848" strokeWidth=".7"/>
          <path d="m14 17 7 6 5 2m-11-17 8 7m-2 7 9-15m-1 14 4-1m3 1 3-4" fill="none" strokeWidth=".62"/>
          <path d="M9 31q9-1 18 0t10 0m-20 3h9" stroke="#fffdf1" fill="none"/>
        </svg>
      </button>
      <div id="fold" hidden={!open}>
        {happiness.question}
        <Link href={happiness.href}>Share in {happiness.label}</Link>
      </div>
    </div>
  );
}

export function Introduction() {
  const [current, setCurrent] = useState(0);
  const next = current === 0 ? 1 : 0;
  const label = introductions[next].name;

  return (
    <>
      <div className="intro" aria-live="polite" aria-atomic="true">
        {introductions.map(({ name, paragraphs }, i) => (
          <div key={name} style={{visibility: current === i ? "visible" : "hidden"}} aria-hidden={current !== i}>
            {paragraphs.map((paragraph, j) => <p key={j}>{paragraph}</p>)}
          </div>
        ))}
      </div>
      <div className="actions">
        <div className="contacts">
          <a href={links.meet}>meet with me</a>
          <a href={links.mail}>email</a>
        </div>
        <button type="button" className="effort" onClick={() => setCurrent(next)} title="Change thinking effort"
          aria-label={"Thinking effort, switch to " + label}>
          {label}
        </button>
      </div>
    </>
  );
}
