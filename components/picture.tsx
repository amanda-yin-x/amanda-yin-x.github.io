"use client";

import Image from "next/image";
import { useState } from "react";
import type { ArtWallItem } from "@/lib/fun-stuff";
import { aliceQuotes } from "@/lib/site";

export function Picture({ work }: { work: ArtWallItem }) {
  const wide = work.id === "lobster-puzzle";
  return (
    <a className="picture" href={work.src} title="Open full-size image">
      <Image src={work.src} width={wide ? 1400 : 1050} height={wide ? 1050 : 1400} alt={work.alt} priority />
    </a>
  );
}

export function Quotes() {
  const [i, setIndex] = useState(0);
  return <div className="quotes">
    <blockquote aria-live="polite">{aliceQuotes[i].replace(/^"/, "“").replace('" - ', "” — ")}</blockquote>
    <button onClick={() => setIndex((i + 1) % aliceQuotes.length)}>Another Wonderland quote</button>
  </div>;
}
