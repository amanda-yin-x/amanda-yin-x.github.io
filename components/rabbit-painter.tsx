"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

// SVG units. The two sleeve segments meet at the elbow. The paw holds the
// brush 36 units from the bristle tip, which follows the actual painted paths.
const shoulder = { x: 80, y: 86 };
const upper = 15, lower = 16, brush = 36;
const degrees = 180 / Math.PI;
const rest = { x: 131, y: 82 };

function pose(tip: { x: number; y: number }) {
  const angle = Math.atan2(tip.y - shoulder.y, tip.x - shoulder.x) - .21;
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

// The brush follows the centre of each inked shape. A clip keeps the
// tapered wingtips, beak and forked tail when the strokes are revealed.
const movements = [
  { ms: 540, d: "M131 82 Q118 107 125 122" },
  { ms: 210, d: "M125 122 q4 2 0 0" },
  { ms: 780, d: "M125 122 C147 97 132 65 111 48" },
  {
    ms: 640, d: "M111 48 Q118 47 121 53",
    shape: "M110 48Q117 45 122 52L121 54Q118 51 115 51l1-1-3 .2 1-1Z"
  },
  {
    ms: 630, d: "M121 53 Q123 47 130 46",
    shape: "M119.5 53Q123 45 131 45.7l-4 2 .5.8-2.6.6.6.8q-2 .8-4 4Z"
  },
  { ms: 330, d: "M130 46 Q132 51 124 52" },
  {
    ms: 630, d: "M124 52 Q120 52 117 56",
    shape: "M126 52l-2.2-.4q-1-1.9-4.5 1.4l-4 2.8 3.5-.8-.4 2 3.2-3.3 2.2-.4Z"
  },
  { ms: 770, d: "M117 56 Q137 67 131 82" },
];

export function BrushStrokes() {
  return <g fill="none" strokeLinecap="round" aria-hidden>
    {movements.map(({d, shape}, i) => (
      <g key={i}>
        {shape && <clipPath id={`swallow-${i}`}><path fill="black" d={shape}/></clipPath>}
        <path data-stroke={i} d={d} pathLength="1"
          clipPath={shape ? `url(#swallow-${i})` : undefined}
          stroke={shape ? "#251d35" : "none"} strokeWidth="6" strokeDasharray="1 1" />
      </g>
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
      <path d="M-8 0Q-7-1 28-1.2V1L-7 1Z" fill="#b04028" strokeWidth=".88"/>
      <path d="m21-1.4 7-.2v3h-7Z" fill="#efb046" strokeWidth=".68"/>
      <path d="M28-1.5C32-3 33-.4 36 0q-4 3-8 1.3Z" fill="#453040" strokeWidth=".72"/>
      <path d="M31-1Q34 0 36 0l-4 1.8Z" stroke="none" fill="#231e45"/>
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
      for (const step of steps) {
        step.path.removeAttribute("stroke-dashoffset");
        step.path.style.removeProperty("opacity");
      }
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
          if (step.shape) {
            step.path.setAttribute("stroke-dashoffset", String(1 - progress));
            step.path.style.opacity = progress > 0 ? "1" : "0";
          }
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
      aria-label={enabled ? "Replay the rabbit painting a swallow over the mountain lake" : "A rabbit paints a swallow over the mountain lake"}
      title={enabled ? "Watch the rabbit paint the bird again" : undefined} onClick={() => replay.current()}>
      {children}
    </button>
  );
}
