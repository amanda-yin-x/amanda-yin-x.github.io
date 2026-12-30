"use client";

import { useState } from "react";
import { aliceQuotes } from "@/lib/site";

export function HomeQuote() {
  const [index, setIndex] = useState(0);
  const [line, speaker] = aliceQuotes[index].slice(1).split('" - ');

  return (
    <button
      type="button"
      className="home-quote"
      title="Pick a rabbit hole · Tap for another quote"
      onClick={() => setIndex(value => (value + 1) % aliceQuotes.length)}
    >
      <em aria-live="polite" aria-atomic="true">
        {index === 0 ? line : <>“{line}” <small>— {speaker}</small></>}
      </em>
    </button>
  );
}
