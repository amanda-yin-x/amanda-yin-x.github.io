"use client";

import { useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import styles from "./wonderland.module.css";

export function Sketch({ name, label, viewBox, children }: {
  name: "tea" | "cinema" | "reading"; label: string; viewBox: string; children: ReactNode;
}) {
  const [take, setTake] = useState(0);
  return (
    <figure className={styles[name]}>
      <svg key={take} viewBox={viewBox} role="img" aria-label={label} fill="none"
        stroke="#30212d" strokeWidth="1.22" strokeLinejoin="round" strokeLinecap="round">
        {children}
      </svg>
      <button type="button" aria-label="Replay the drawing" title="Replay the drawing"
        onClick={() => setTake(value => value + 1)}>
        <RotateCcw aria-hidden size={15} strokeWidth={1.5}/>
      </button>
    </figure>
  );
}
