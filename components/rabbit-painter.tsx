"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

// SVG units. The two sleeve segments meet at the elbow. The paw holds the
// brush 29 units from the bristle tip, which follows the actual painted paths.
const shoulder = { x: 80, y: 86 };
const upper = 15, lower = 16, brush = 29;
const degrees = 180 / Math.PI;
const rest = { x: 127, y: 82 };

function pose(tip: { x: number; y: number }) {
  const angle = Math.atan2(tip.y - shoulder.y, tip.x - shoulder.x) - .24;
  const x = tip.x - brush * Math.cos(angle);
  const y = tip.y - brush * Math.sin(angle);
  const dx = x - shoulder.x, dy = y - shoulder.y;
  const distance = Math.hypot(dx, dy);
  const cosine = (distance ** 2 + upper ** 2 - lower ** 2) / (2 * upper * distance);
  const reach = Math.atan2(dy, dx) + Math.acos(Math.min(1, Math.max(-1, cosine)));
  const elbowX = shoulder.x + upper * Math.cos(reach);
  const elbowY = shoulder.y + upper * Math.sin(reach);
  const bend = Math.atan2(y - elbowY, x - elbowX);
  return [
    `translate(${shoulder.x} ${shoulder.y}) rotate(${reach * degrees})`,
    `translate(${elbowX} ${elbowY}) rotate(${bend * degrees})`,
    `translate(${x} ${y}) rotate(${angle * degrees})`,
  ];
}

const restingPose = pose(rest);

// Uninked paths lift the brush between the palette, ridge and lake.
const movements = [
  { ms: 610, d: "M127 82 Q108 97 115 125" },
  { ms: 280, d: "M115 125 q5 3 0 0" },
  { ms: 670, d: "M115 125 Q134 108 118 76" },
  { ms: 570, d: "M118 76 Q124 73 128 74 L134 72", color: "#ffdc78", width: 2.1 },
  { ms: 370, d: "M134 72 Q136 83 119 92" },
  { ms: 590, d: "M119 92 Q125 90 130 91 T137 90", color: "#fff1a7", width: 2.1 },
  { ms: 290, d: "M137 90 Q138 95 133 99" },
  { ms: 530, d: "M133 99 Q127 99 124 101 L118 101", color: "#fff6cf", width: 1.75 },
  { ms: 570, d: "M118 101 Q113 91 127 82" },
];

export function BrushStrokes() {
  return <g fill="none" strokeLinecap="round" aria-hidden>
    {movements.map(({d, color, width}, i) => (
      <path key={i} data-stroke={i} d={d} pathLength="1"
        stroke={color ?? "none"} strokeWidth={width} strokeDasharray="1 1" />
    ))}
  </g>;
}

export function Paintbrush() {
  return <>
    <g data-joint="shoulder" transform={restingPose[0]}>
      <path d="M-5 0Q-6-8 4-7l11 1q8 5 2 11L2 7Q-5 6-5 0Z" fill="url(#coat-check)"/>
      <path d="M-3 4Q6 6 15 1l1 5L0 7Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="M-3-2q3-4 8-3m-9 5 2 3" strokeWidth=".7"/>
    </g>
    <g data-joint="elbow" transform={restingPose[1]}>
      <path d="M-2-5Q5-7 14-4l-1 9Q0 9-4 4q-4-5 2-9Z" fill="url(#coat-check)"/>
      <path d="M-3 3q8 2 14-1l-1 4-10 .5Z" fill="url(#pen-cross)" stroke="none"/>
      <path d="m10-5 4 .3-.6 10-4 .5Z" fill="#25526a"/>
      <path d="m5-4 1 2m-4-1 2 3m-6-3 2 2" strokeWidth=".6"/>
      <circle cx="11.5" cy="2.6" r=".9" fill="#ffd478" strokeWidth=".4"/>
    </g>
    <g data-joint="paw" transform={restingPose[2]}>
      <path d="M-8 0Q-7-1 21-1.2V1L-7 1Z" fill="#b04028" strokeWidth=".88"/>
      <path d="m14-1.4 7-.2v3h-7Z" fill="#efb046" strokeWidth=".68"/>
      <path d="M21-1.5C25-3 26-.4 29 0q-4 3-8 1.3Z" fill="#453040" strokeWidth=".72"/>
      <path d="M24-1Q27 0 29 0l-4 1.8Z" stroke="none" fill="#ffdf7e"/>
      <path d="M-3-4c5-4 11 0 8 5 1 4-5 5-8 3Z" fill="#fff9e9"/>
      <path d="M1-3q4 1 2 4M-1-3q3 2 2 4m-3 1 2 1" strokeWidth=".72"/>
    </g>
  </>;
}

export function Painter({ children }: { children: ReactNode }) {
  const host = useRef<HTMLButtonElement>(null);
  const replay = useRef<() => void>(() => {});
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const root = host.current!;
    const joints = root.querySelectorAll<SVGGElement>("[data-joint]");
    const paths = root.querySelectorAll<SVGPathElement>("[data-stroke]");
    const steps = movements.map((move, i) => ({ ...move, path: paths[i], length: paths[i].getTotalLength() }));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let played = false;

    function setPose(transforms: string[]) {
      joints.forEach((joint, i) => joint.setAttribute("transform", transforms[i]));
    }

    function finish() {
      cancelAnimationFrame(frame);
      setPose(restingPose);
      for (const step of steps) step.path.removeAttribute("stroke-dashoffset");
    }

    function play() {
      if (preference.matches) return;
      played = true;
      cancelAnimationFrame(frame);
      const start = performance.now();
      function paint(time: number) {
        let elapsed = Math.max(0, time - start);
        let moved = false;
        for (const step of steps) {
          const t = Math.min(1, Math.max(0, elapsed / step.ms));
          const progress = t * t * (3 - 2 * t);
          if (step.color) step.path.setAttribute("stroke-dashoffset", String(1 - progress));
          if (!moved && t < 1) {
            setPose(pose(step.path.getPointAtLength(step.length * progress)));
            moved = true;
          }
          elapsed -= step.ms;
        }
        if (moved) frame = requestAnimationFrame(paint);
        else finish();
      }
      paint(start);
    }

    function syncMotion() {
      setEnabled(!preference.matches);
      if (preference.matches) finish();
    }
    replay.current = play;
    syncMotion();
    preference.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .5 && !played) play();
      if (!entry.isIntersecting && played) finish();
    }, { threshold: [0, .5] });
    observer.observe(root);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncMotion);
      finish();
    };
  }, []);

  return (
    <button ref={host} type="button" className="painter" disabled={!enabled}
      aria-label={enabled ? "Replay the rabbit painting the mountain lake" : "A rabbit paints the mountain lake"}
      title={enabled ? "Watch the rabbit paint again" : undefined} onClick={() => replay.current()}>
      {children}
    </button>
  );
}
