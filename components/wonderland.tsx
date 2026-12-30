"use client";

import { useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Rose, Sprig } from "./pen";
import styles from "./wonderland.module.css";

function Sketch({ name, label, viewBox, children }: {
  name: "tea" | "cinema"; label: string; viewBox: string; children: ReactNode;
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

function Heart() {
  return <path d="M0 5C-15-4-5-11 0-5 5-12 15-5 0 5Z" fill="var(--rose)" strokeWidth="1.2"/>;
}

export function TeaParty() {
  return (
    <Sketch name="tea" viewBox="0 0 336 168"
      label="A clock-faced teapot pours tea into a heart-patterned cup. Little hearts rise with the steam.">
      {/* Stars above the tea table */}
      <g className={styles.sparkle} stroke="var(--ink)">
        <path d="M34 58q-1 8-7 9 6 2 7 9 1-8 7-9-7-1-7-9Zm119-25q0 7-6 8 5 0 6 8 0-7 6-8-5 0-6-8Zm140 27q-1 10-8 11 7 1 8 10 0-9 7-10-7-2-7-11Z"/>
        <path d="M19 86h7m-3-4v8M142 19h7m-3-3v7m132 24h7m-4-3v7"/>
      </g>
      <g stroke="var(--ink)" strokeWidth=".75" opacity=".8">
        <path d="m60 42 5 5m-2-10 6 8m4-9v6m30-15v-6m-4 8-4-8m14 5 6-9m166 67 4-6m4 7 4-4m-97-48 1 4m77 20 1-2"/>
      </g>
      <path d="M13 152q23-4 82-3l44 2 31-3 14 2 45-1 4-1q63-2 78 5l-63 4-56-3-51 4-12-2-69 2Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m62 149 62-1 49 4-56 3-60-2Zm142 0 44-2 39 4-48 4Z" fill="url(#pen-cross)" stroke="none"/>
      <path d="M19 153q17-7 46-7m78 5 28 1m4 4q4 1 9 0m88-4h29m-264 7h22m154 1h45m7 0 17-1" strokeWidth=".72" stroke="var(--ink)"/>
      <Sprig transform="translate(51 144) rotate(-55) scale(.9)"/>
      <Rose x={32} y={138} scale={.8} angle={-24}/>
      {/* A pair of playing cards under the pot */}
      <g transform="rotate(-6 110 143)">
        <path d="m41 134 100-3 41 15-111 3Z" fill="var(--china)"/>
        <path d="m52 136 4 3 94 4-15 2-75-2 10 5 100-5-28-10Z" fill="url(#pen-cross)" stroke="none"/>
        <path d="m42 130 101-2 36 13-106 4Z" fill="var(--china)"/>
        <path d="m52 132 3 2 4-2 3 3-6 1zm105 5-4 1 5 2 4-1Z" fill="var(--rose)" strokeWidth="1"/>
      </g>
      <path d="m71 146 55-4m-41 6 43-3m-24 4 52-3m-93-5 5 3m-2-4 7 4m27-6q14-4 33-1l20 3-53 1Z" strokeWidth=".65" fill="url(#pen-shade)"/>
      <path d="M15 154q74 3 124 0m-82 5h24m92-4 100-1m13 0 16 1" stroke="var(--ink)" strokeWidth="1"/>
      {/* The pot turns about the lip so the stream stays connected. */}
      <g className={styles.pot}>
        <path d="M73 76C42 48 22 93 61 108l12 5 2-6C37 93 50 62 71 85Z" fill="var(--mint)"/>
        <path d="M57 73q-9 0-11 11m3 12q7 8 17 10m-19-19 2 1m-1 3 2 1" strokeWidth=".9"/>
        <path d="M44 75q-5 22 23 31l-1 5-12-7-7-6-4-9Zm14-4 9 5 4 7-11-8-8 3Z" fill="url(#pen-cross)" stroke="none"/>
        <path d="m48 73 3 3m1-6 3 5m2-6 2 4m1-5 3 5m-13 23 4-4m-1 7 3-5" strokeWidth=".68"/>
        <path d="M134 87c26 2 29-25 44-26l8 4c-17 5-8 41-49 47Z" fill="var(--china)"/>
        <path d="M140 90q19-2 26-15l11-11 5 3c-16 7-8 40-42 43Z" fill="var(--mint)" stroke="none"/>
        <path d="M142 108q19-1 26-18t12-23c-9 13-7 28-19 35l-9 6-9 3Z" fill="url(#pen-shade)" stroke="none"/>
        <path d="M177 60q10 0 10 6-6-1-12-4Z" fill="var(--gold)"/>
        <path d="m158 81 6 4m-8-1 6 4m-10-2q-1 11 10 10m5-22 6 4m-4-7 7 4M151 99q8 1 10-5" strokeWidth=".75"/>
        <path d="m175 62 8 7m-29 33q12-9 17-25m-6 6 5-1m-8 6 5-1" strokeWidth="1.2"/>
        <path d="M87 127q-4 8-1 9l45-1-4-10Z" fill="var(--mint)"/>
        <path d="M83 61C78 71 51 77 65 111c10 28 71 26 80-4 6-23-14-37-18-47Z" fill="var(--china)"/>
        <path d="M86 67c-54 37-3 66 23 64 30-3 55-30 16-65l-4 12-23 6Z" fill="#1a989a" stroke="none"/>
        <path d="M70 85q7-11 31-14l22 1 11 7-16-3-31 4-16 18Z" fill="#77ded0" stroke="none"/>
        <path d="M62 98q4 25 45 26c16 2 31-8 39-20-4 17-19 28-39 27q-42 1-45-33Z" fill="#14516e" stroke="none"/>
        <path d="M80 77q-22 13-14 29c7 20 35 19 53 15q12-3 25-16-3 19-30 25l-11-2-7 2-8-2-11-5-13-12-3-12 4-13Z" fill="url(#pen-shade)" stroke="none"/>
        <path d="M66 93q5-24 53-20l17 12 6 19-19 18-45-7Z" fill="url(#dry-brush)" stroke="none"/>
        <path d="M72 118q34 20 69-4l-6 7q-30 20-62 0Z" fill="var(--gold)" strokeWidth=".7"/>
        <path d="M77 64q25-4 55-2l2 4q-30 4-59 1Zm6-2q5-14 20-14 20-2 25 14Z" fill="var(--mint)"/>
        <path d="m78 63 55-1 1 3-56 3Z" fill="var(--gold)"/>
        <path d="M83 62q22-2 25-14 14 3 18 12Z" fill="url(#pen-shade)" stroke="none"/>
        <path d="M91 59q6-7 12-7m10 0 4 6m-6-3 2 4m-24 5 25-1m-29 6 37-1M70 97l-2 5m3-3-1 6m3-4 1 6m57-27 7 9m-9-11 4 6" strokeWidth=".65"/>
        <path d="M100 48q-2-3 0-7 6-6 11 0 3 5-1 7Z" fill="var(--gold)"/>
        <path d="M88 56l9-2m-23 22q-14 15-5 29m1-16 5-9m-4 15 3-6m62-7 5 10m-4-4 4 10m-6 12 2-5"/>
        <path d="M75 95q-7-1-5-7t9 1m-5 23q4 5 7-3m51-24q8 3 8 10t-6 10" stroke="#ffedab"/>
        <Rose x={76} y={95} scale={.55} angle={-18}/>
        <Rose x={135} y={97} scale={.59} angle={20}/>
        <path d="M82 99q1 27 26 25c15 0 24-10 24-24Z" fill="url(#pen-cross)" stroke="none"/>
        <circle cx="105" cy="98" r="24.5" fill="var(--gold)"/>
        <circle cx="105" cy="98" r="21" fill="var(--china)"/>
        <path d="M85 105q2 10 20 11c12 0 20-12 20-18q-1 20-19 21-15 0-21-14Z" fill="url(#pen-shade)" stroke="none"/>
        <circle cx="105" cy="98" r="13.5" stroke="#b37332" strokeWidth=".7"/>
        <circle cx="105" cy="98" r="19.1" strokeDasharray=".35 1.65" strokeWidth="1.2"/>
        <path d="M84 98c0-27 41-30 42-1 1 27-41 30-42 1Zm21-18v4m-1 28v4M88 98h3m27-1h4m-30-11 2 2m23-3-2 2m-21 22-2 2m24-3 2 2"/>
        <path d="m105 98-8-6" strokeWidth="2.2"/>
        <path className={styles.hand} d="m105 98 6-13" strokeWidth="1.9"/>
        <circle cx="105" cy="98" r="2.2" fill="#c94626"/>
        <path d="m73 76-6 8m4-4-7 10m3-1-3 9m-1-12-2 12m3 12 3 5m0-5 5 7m8 4 4 4m40-4 7-4m3-11-5 9 10-6m16-19q9-5 12-13m-11 10 5-5m-8 8 2 4m-3-3 2 5m-7 4 1-7m-5 0 1 5m-86-23-3 2m-1 4 4-1m-28 7 3-3" strokeWidth=".55" opacity=".75"/>
        <path d="m88 134 35-.6m-36-2 22 .8m-38-12 5 4m53-3 6-3m-66-36 5-5m13-11 6-.3M104 41l-2 2" strokeWidth=".66"/>
      </g>
      <path className={styles.pour} pathLength="1" d="M185 65q14-1 19 42" stroke="var(--tea)" strokeWidth="3.6"/>
      <path className={styles.pour} pathLength="1" d="M187 63q15 0 21 42" strokeWidth="1"/>
      {/* Steam curling up into hearts */}
      <g strokeWidth="1.12" stroke="var(--ink)">
        <path className={styles.steam} d="M221 94c-12-17 19-21 5-38m9 39c14-17-12-24 4-36m9 37c-9-10 11-15 3-27" pathLength="1"/>
        <g transform="translate(229 39)"><g className={styles.float}><Heart/></g></g>
        <g transform="translate(253 52) scale(.74)"><g className={styles.floatLater}><Heart/></g></g>
        <g transform="translate(212 60) scale(.49)"><g className={styles.float}><Heart/></g></g>
      </g>
      {/* Cup, tea, saucer and matching heart */}
      <path d="M179 142q53-7 108-1-6 12-60 10-43 0-48-9Z" fill="var(--china)"/>
      <path d="m186 143 91-1m-78 3 16 2m-20-3 6 2m62-43c31-13 29 23-5 26l2-6c23-4 25-24 5-14Z" fill="var(--mint)"/>
      <path d="M178 140q19-3 27-3m-30 7 20 6m7 1 25 2m42-43q11-6 13-1m-8 10-2 4m1-1 3-5m-28 21 9-9m-12 13 4-4m-34-8-5-3m-5-15-8-2" strokeWidth=".63"/>
      <path d="M186 143q48 8 95-1l-10 5-27 4-46-2Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m201 146 48-2m8 0 10-1m0-15 6-6m-2 4 6-7m1 2 6-8" strokeWidth=".62"/>
      <path d="M214 135v7h31v-8M191 104c9 46 67 50 76-2Z" fill="var(--china)"/>
      <path d="M193 107q33 6 73-2l-5 11q-27 6-64 0Z" fill="var(--mint)" strokeWidth=".8"/>
      <path d="M196 116q12 9 23 12 18 9 39-1-10 14-26 13l-16-2q-11-4-20-22Z" fill="#dd9c5b" fillOpacity=".53" stroke="none"/>
      <path d="M197 118q5 8 16 12l12 4 13 1q6 1 15-5-14 14-32 9t-24-21Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="M212 135q20 10 36-1l-2 5-18 3-12-2Z" fill="var(--gold)" strokeWidth=".87"/>
      <path d="M191 104c-1-9 75-12 76-2 1 10-75 12-76 2Z" fill="var(--china)"/>
      <path d="M196 106q29-9 67-2-32 9-67 2Z" fill="var(--tea)" strokeWidth=".9"/>
      <path d="M195 113q34 6 67-2m-61 7 4 5m-1-5 5 6m-1-5 4 5m41-4-5 7m1-8-4 6" strokeWidth="1"/>
      <path d="M194 108c23 5 53 3 70-2M195 114q30 7 65 0" stroke="#fec864" strokeWidth="1.35"/>
      <path d="M210 120q1 11 10 10 3-3-2-4m24-4c8-5 3 8-2 8q-4-1 0-4M206 103l8-1m20-2h10" strokeWidth=".78"/>
      <path d="M198 111q33 6 64-1" stroke="#fff6dd" strokeDasharray=".3 4" strokeWidth="1.4"/>
      <g className={styles.splash} stroke="var(--tea)">
        <path d="M201 102l-3-5m9 4 5-6m0 6 3-2" strokeWidth="1"/>
        <circle cx="197" cy="93" r="1"/><circle cx="214" cy="91" r="1.4"/>
      </g>
      <g transform="translate(230 126)"><Heart/></g>
      <Sprig transform="translate(278 146) rotate(79) scale(.82)"/>
      <Rose x={286} y={141} scale={.94} angle={-11}/>
      <path d="M295 149q9-8 13-3-5 5-13 3Zm-111 8q8-7 13 0-9 5-13 0Z" fill="var(--rose)" strokeWidth=".81"/>
    </Sketch>
  );
}

function Reel({x, y}: {x: number; y: number}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={styles.reel}>
        <circle r="26" fill="#554268" strokeWidth="1.6"/>
        <circle r="24.3" fill="url(#pen-cross)" stroke="var(--gold)" strokeWidth=".65"/>
        <circle r="22.5" strokeWidth=".9" fill="#e6b765"/>
        <path d="M-20 6Q-8 24 9 14L21 4C15 30-13 27-20 6Z" fill="url(#pen-shade)" stroke="none"/>
        <circle r="21" strokeDasharray=".8 2.2" strokeWidth=".8"/>
        <circle r="5.2" fill="var(--mint)"/>
        <circle r="2.1" fill="#fff3cc"/>
        {[0,72,144,216,288].map(angle =>
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M-6-13c0-9 13-9 13 0s-13 9-13 0Z" fill="var(--night)"/>
            <path d="M3-18c3 2 4 9-3 10" stroke="#a07db7" strokeWidth="1.8"/>
            <path stroke="#fce1a2" d="M-3-16q-3 3 0 6" strokeWidth=".95"/>
          </g>
        )}
      </g>
    </g>
  );
}

export function MidnightCinema() {
  return (
    <Sketch name="cinema" viewBox="0 0 410 246" label="An old film projector lights up a tiny door. Two eyes blink above a mysterious grin as a key swings from the lock.">
      <path d="M9 216q55-9 124-2l41 6-112 5 11-3-32 2Zm177 0 112-5 87 3-9 8-46-2 8 4-136-3Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m15 216 22-3 22 1-13 7Zm65-2 65-2 9 6-57 3Zm135 1 83-7 88 8-41 4Z" fill="url(#pen-cross)" stroke="none"/>
      <path stroke="var(--ink)" d="M17 216q72 3 139-1m-119 5h81m72-4q118-4 198 0m-121 5h52m10-1h19" strokeWidth="1"/>
      {/* A moon and the light caught in the projector beam */}
      <path d="M205 24c-24 5-19 36 6 31-16 17-43-7-28-25q8-10 22-6Z" fill="var(--gold)"/>
      <path d="M187 33q-7 8-3 16m4-16-2 4m-1 10 3 5m1 0 3 3" strokeWidth=".9"/>
      <path d="M189 27q-14 26 20 29c-13 13-45-3-20-29Z" fill="url(#pen-shade)" stroke="none"/>
      <g stroke="var(--ink)" strokeWidth=".8">
        <path d="M170 46q-2-20 20-26m-14 30 5 8m39-7 4-4m-13 17 5-4M154 25l4 4m0-4-4 4m99 11h6m-3-4v8m129 64h5m-3-3v6M28 79h8m-4-4v8"/>
        <path d="M22 147q-13-9-1-17m-5 16-4-5m349-89q-8-17-30-15m22 8 6 5m21 28 4 9" opacity=".75"/>
      </g>
      <g className={styles.sparkle} stroke="var(--ink)">
        <path d="M157 59q-1 10-8 10 8 1 8 9 1-9 8-10-7 0-8-9Zm74-20q0 7-6 8 5 1 6 8 1-7 6-8-5 0-6-8ZM56 43v10m-5-5h10m154 20v7m-4-3h9M365 50v10m-5-5h11"/>
      </g>
      <path className={styles.beam} d="M162 125 309 64l-3 144-145-53Z" fill="var(--gold)" stroke="none"/>
      <path d="m162 128 89-31v77l-89-20Z" fill="#f8bf37" stroke="none" className={styles.innerBeam}/>
      <g strokeWidth=".77" stroke="var(--ink)" strokeDasharray="8 6 2 7">
        <path d="M164 124 267 81m-103 75 107 40m-99-68 26-9m-27 32 36 10"/>
      </g>
      <g className={styles.dust} stroke="#df911b" strokeWidth="1.25">
        <path d="m182 141 2-1m17 16 1 1m25-43 2-2m14 38 3 1m-26-20 3-1M194 123v3m-1-2h3m31 35 4 2m-24-16-1 1"/>
        <path d="M214 104q1 7 6 8-6 1-6 7-1-7-6-7 6-1 6-8Zm20 26q1 6 5 6-4 1-5 6-1-6-5-6 5-1 5-6Z" fill="#fff29e"/>
      </g>
      {/* Two film reels and a hand-cranked projector */}
      <path d="M82 164l-33 50h7l33-46 2 45h7l-2-47 34 48h7l-35-51Z" fill="#bb683b"/>
      <path d="m50 213 34-48 7 13 4 35h3l-1-46 32 45-36-50Z" fill="url(#pen-cross)" strokeWidth=".7"/>
      <path d="M55 204l6 3m-4-6 6 3m65-1-6 3m4-5-6 3m-30-5 8-.5m-8-3h8" strokeWidth="1.3"/>
      <path d="M43 107q-23-15-4-36M62 57l53-2 4 4-62 3Z" fill="#41354d"/>
      <path d="m59 59 56-2" strokeWidth="1.6" strokeDasharray="2 2" stroke="#ead68f"/>
      <path d="m61 83 26 42 39-45-8-8-28 42-22-32Z" fill="var(--lilac)"/>
      <Reel x={61} y={83}/><Reel x={118} y={81}/>
      <path d="m44 115 85-6 8 7 1 48-85 7-11-6Z" fill="#51436d"/>
      <path d="M40 114q0-4 4-4l84-2 4 55-85 4q-5 0-5-5Z" fill="var(--gold)"/>
      <path d="m47 116 76-2 2 43-76 3Z" fill="#7861ac"/>
      <path d="m50 131 26-9 4 8 19 1 25-10-1 37-75 3Z" fill="#4a3f74" stroke="none"/>
      <path d="m46 116 78-2-1 42-75 2Z" fill="url(#dry-brush)" stroke="none"/>
      <path d="m45 156 70-3 9-6-2-33 9 43 1 7-77 4Z" fill="url(#pen-shade)" stroke="none"/>
      <path strokeWidth=".64" d="M37 124q-1 25 4 38m2-51 24-3m3 1 8-1m42 2 7-1m-5 0 13 6m1 0 1 42m-89 13 20 2m-6-1 13-1m11 1 41-3m-37 19 1 12m10-18 9 10m-61 16 19-29M119 93l8 9m31 45 1 8m-20-25 1 11m-64-13v7m-3-13v17m44 14 4-4m-33-1 11 1m-16-26 8-1"/>
      <path d="m53 125 16-1m-16 5 16-1m-16 5 16-1m-15 5 15-1m-12-22 41-1m17 10 2 27" stroke="#f8ce7a" strokeWidth=".74"/>
      <path d="m45 120 1 39m1 4 69-3m-3-48 13-.4m-80 46 3-3m69-8 3-2m-3-3 2-3m-3-6 3-2m-2-4 2-2m-3-5 2-2" strokeWidth=".7"/>
      <path d="m47 116 76-2 2 43-76 3Zm-1 0-5-4m78 47 8 3M53 124l17-1m-17 5 17-1m-17 5 17-1m-16 5 16-1"/>
      <path d="m79 119 31-1 1 36-31 1Z" fill="var(--china)"/>
      <path d="M82 122l25-1 1 30-25 1Z" strokeWidth=".65"/>
      <path d="M95 128c-3 5-12 8-9 13q3 4 8 0l-3 6 9-1-4-5q8 4 8-3 0-2-9-10Z" fill="var(--night)"/>
      <path d="m130 129 12-1 16-8 4 38-19-8-12 1Z" fill="var(--mint)"/>
      <path d="m137 130 1 20m6-22 1 22m12-28 1 33m-30-22 6-2m-4 6 5-2"/>
      <path d="M131 145l13-4 17 7v10l-19-8-11 1Z" fill="url(#pen-cross)" strokeWidth=".6"/>
      <path d="m145 130 9-5m-8 7 7-3m-2 15 5 3m-7 0 5 2" strokeWidth=".76"/>
      <ellipse cx="161" cy="139" rx="3.1" ry="18.8" fill="#a36b42"/>
      <ellipse cx="161.5" cy="139" rx="2.2" ry="14.8" fill="#ffdf79" strokeWidth=".8"/>
      <path d="m161 130 .5 9" stroke="#fffbea" strokeWidth="1.5"/>
      <circle cx="58" cy="149" r="5.2" fill="var(--gold)"/>
      <g className={styles.crank}>
        <path d="M58 149 32 160v-12" strokeWidth="3.5"/>
        <path d="M58 149 32 160v-12" stroke="#e4b25e" strokeWidth="1.8"/>
        <path d="M28 138q2-4 7-2l1 13h-7Z" fill="#d64d34"/>
        <path d="M30 139v7" stroke="#ffe3a1" strokeWidth=".82"/>
      </g>
      <Sprig transform="translate(35 217) rotate(-17) scale(1.12)"/>
      <Sprig transform="translate(34 216) rotate(-62) scale(.74)"/>
      <Rose x={21} y={195} scale={1.14} angle={-22}/>
      <Rose x={40} y={206} scale={.71} angle={18}/>
      {/* Arched screening room with an opening door */}
      <path d="m250 214 1-102c0-85 110-86 111 0l-1 102Zm-4 0v-8h119l3 8Z" fill="#d58d40"/>
      <path d="M255 202v-93c0-69 96-85 103 0v96" stroke="#ffd473" strokeWidth="3.3"/>
      <path d="M250 107c0-69 93-75 105-25q-5-32-39-36l-16 1 8-3-26 7-19 13Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="M248 209h116l3 6-124-1Z" fill="url(#pen-cross)" strokeWidth=".63"/>
      <path d="M258 205V111c0-75 96-76 96-1v95Z" fill="var(--night)"/>
      <path d="M248 140l.4-36q0-29 24-48m-18 24-4 13m55-44q20-1 35 13m-6-5 17 13 8 16m-16-25 7 8m-4 0 9 15m7 14 2 27m-4 33-1 27m-111 5v11l-5 7m99 9h-55m35 3-17 2m-63-11 5-5" strokeWidth=".72"/>
      <path d="M255 94q4-19 20-30m58 0 8 6m-86 58v67m102-71v51m-96 33h92" strokeWidth=".9"/>
      <path d="M259 106q4-52 49-49 41 6 45 55l-1 91-15-5-18 3 3-7-36 3-16-6-11 10Z" fill="url(#pen-cross)" stroke="none"/>
      <path d="M260 100q9-51 55-42l7 5 20 11-18-4q-25 49-64 31Z" fill="#ad2744"/>
      <path d="M279 79q7 13 28-7t31 2m-73 21q19 11 35-14m-20 10q7-1 20-13" stroke="#f76849" strokeWidth="3"/>
      <path d="M259 100q34 15 59-27" stroke="#e0ae4c" strokeWidth="2"/>
      <path d="M260 103q33 14 59-25" stroke="#f0c972" strokeDasharray=".5 4" strokeWidth="2.1"/>
      <path d="M260 189q26-4 76-1v17h-77Z" fill="#7f699a" stroke="none"/>
      <path d="m263 201 16-12h12l-12 12 14-1 4-12h11l2 12 16-1-7-11h11l12 10-12 7H267Z" fill="#27213b" stroke="none"/>
      <path d="M265 195h67m-67 6h71m-58-6 4 5 9-5h7l-2 5 13-1-2-4h11l4 4" stroke="#c6a5bd" strokeWidth=".65"/>
      <path d="M259 145h-8m9 4h-8m3 38-2 5m4-2-2 5m-2-68 3-5m-3 8 3-3m2-30 4-11" strokeWidth=".74"/>
      <g stroke="#fff4d9" transform="rotate(-9 303 140)">
        <path d="M265 128q10-15 23-4m9-2q12-11 23 3m-37 15q8 6 12 0 1 5 10 1m-15-4 5 2 5-3Zm-14 3-10-3m46 2 9-3m-9 6 13-1" strokeWidth=".9"/>
        <g className={styles.eyes} fill="#ffd24e">
          <path d="M269 134q10-14 20 0-12 7-20 0Zm29-2q11-13 20 0-10 9-20 0Z"/>
          <path d="M280 130v5m28-6v5" stroke="var(--night)" strokeWidth="3"/>
        </g>
        <path d="M266 143q29 17 58-1-25 33-58 1Z" fill="#fff1c6" stroke="#fff1c6"/>
        <path d="M276 147l4 8m4-5 2 8m7-7v9m7-10v9m8-11-2 10m8-12-3 9m8-12-3 7" stroke="#392432" strokeWidth="1.13"/>
      </g>
      <g className={styles.door}>
        <path d="M258 205V111c0-75 96-76 96-1v95Z" fill="var(--lilac)"/>
        <path d="M266 117c-3-66 81-71 80-1Zm0 9 79-1v70l-79 1Z" fill="var(--china)"/>
        <path d="m306 78 11 15-11 16-11-15Z" fill="var(--rose)"/>
        <path d="M268 114q11-30 32-36l19-4q-33-13-46 17Zm1 78 8-5 4-58-14-2Z" fill="url(#pen-shade)" stroke="none"/>
        <path d="m309 125 33 .5-4 53-10 11 4-54-36 1Z" fill="#74a7a0" stroke="none"/>
        <path d="M310 131q12 31 2 58m-12-58q-9 27-5 45m27-12-4 21m2-49-3 18m-20 37 38-3" strokeWidth=".7"/>
        <path d="M336 135v49m-61-1h26m-29-48v7m63-41q-2-10-9-15m-52 15q2-7 7-10" strokeWidth="1"/>
        <circle cx="277" cy="149" r="6" fill="var(--gold)"/>
        <g className={styles.key}>
          <path d="M277 150c-8 4-8 11 0 11s8-10 0-11Zm0 11v22m0-2h7v-5h-6m0-3h5" strokeWidth="2"/>
        </g>
      </g>
      {/* Tiny thorns at the top of the arch */}
      <path d="M362 170c9-38-2-55 6-76 7-19-6-38-31-50l9 2-14-11m32 57 12-13 3-11" stroke="#346352" strokeWidth="2.2"/>
      <Sprig transform="translate(363 102) rotate(32) scale(.86)"/>
      <Sprig transform="translate(350 53) rotate(-37) scale(.82)"/>
      <Sprig transform="translate(367 136) rotate(28) scale(.87)"/>
      <Rose x={346} y={48} scale={1.08} angle={12}/>
      <Rose x={360} y={62} scale={.69} angle={36}/>
      <Rose x={375} y={93} scale={.64} angle={-34}/>
      <Sprig transform="translate(234 211) rotate(17) scale(1.1)"/>
      <Sprig transform="translate(357 210) rotate(-25) scale(.84)"/>
      {/* Toadstools and grass */}
      <path d="m204 213 6-25 4 1-1 24m13 0 4-14 4-1v14m132 1-2-23h7l4 23Z" fill="var(--china)"/>
      <path d="M190 189q13-38 39 0-18 8-39 0Zm30 11q10-23 23-1-8 5-23 1Zm130-8q12-33 35-6-11 10-35 6Z" fill="var(--rose)"/>
      <path d="M201 182q1-6 6-2 0 5-6 2Zm10 3q5-7 8 1-7 3-8-1Zm15 13 3-3 3 3Zm133-11q1-5 5-4l1 4Zm9-6q4-6 7 0-3 4-7 0Z" fill="var(--china)"/>
      <path d="M204 192l6 1 3 20-5-3Zm159 2 6-2 5 21-6-3Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m194 190 9-8-7 7 21-2-4 4 15-2m126 1 10-11-7 10 11-2-4 5 16-6" strokeWidth=".75"/>
      <path d="m191 191 10 2 13-1m16 10 6-1m130-7 14-5" stroke="#c29657"/>
      <path d="m194 33 1 1M191 214l-6-9 9 7-1-13 7 14m39-3 3-5m138 9 8-16-3 14 9-8m-368 9-4-7 9 7-5-14 9 14"/>
    </Sketch>
  );
}
