import Link from "next/link";
import { Dormouse } from "./dormouse";
import { Rose, Sprig } from "./pen";
import styles from "./folders.module.css";

function Grin() {
  return (
    <g>
      {/* The striped tail curls around a watercolour brush. */}
      <g className={styles.tail}>
        <path fill="#f6b448" d="M154 140c32-5 47-19 38-40-6-15-27-21-23-38 3-14 20-20 29-10 6 6-1 12-8 9-10-4-12 6-1 14 15 11 25 24 22 42-3 22-23 36-56 39Z"/>
        <path fill="#b84123" d="M180 50q-9 10 3 17l-1-5q-4-5 6-13Zm-11 17 15 4 7 6q-9 2-15 5Zm14 22q8-10 16-5l4 5q-11-1-14 6Zm9 11q10-6 17-2l2 9q-10-4-17 2Zm1 18q10 5 16 2l-4 10-17-4Z"/>
        <path d="M171 55q-1 15 20 28c17 12 24 39 4 58l-18 6 17-23c13-30-43-50-23-69Z" fill="url(#pen-shade)" stroke="none"/>
        <path strokeWidth=".65" d="m171 64 5 6-5-3m11-11q4-5 11-2m-6 14 5 9-4-2m4 6 6 4-4-1m7 6 4 9m-12 12-3 10m5-7-2 6m13-11 1 5m-11-13 3 6M182 83l-3-3"/>
        <path d="M175 59q2-9 10-9m17 44 3 4m1 13-1 7m-23 14 10 7" strokeWidth=".85"/>
      </g>
      <path fill="#ffbf59" d="m60 166 6-23 10-31-11-3 6-4-12-6 7-1-3-6 6 1q-1-10 5-17l-2-25 22 13q13-9 32-4l18-17 4 26q9 6 11 16l7-2-3 6 9 1-8 8 5 1-11 5-7 8 20 27 3 27Z"/>
      <path d="M71 83q8-10 22-10l10 10 10 1 14-14q10-5 22 10l-4 12 8 5-16 13 3 4-26 8-19-1-24-14 8-1-11-7 9-2Z" fill="#fff0c7" stroke="none"/>
      <path d="M82 67q-7 16-19 23l10-1-4 7 9 2c3 16 35 30 59 16l-19 9-35 7-11-16-11-5 7-6-6-5 5-4Z" fill="url(#pen-shade)" stroke="none"/>
      <path fill="#c74223" d="m77 71-2-14 13 9Zm54-10 10-12 3 17ZM97 63l7-2 4 14Zm13-3 8-1-3 11Zm12 1 5 1-6 10ZM69 86l1-6 12 5Zm-2 6 15 1-11 4Zm88-15 3 5-11 1Zm5 10 2 5-15-2Z"/>
      <path fill="#81bf91" d="M83 85q7-9 17 0-10 8-17 0Z"/>
      <path d="M78 73q-2-5 1-12l3 5m58-13-7 8m-30 19-8-9 2 6m18-4-3 9 4-4m20 10 19-4-11 5 16 1m-88 0 7-3-8 1m5 16-9-3m28-11 2 2m2-3 2 3m18-5-1 4m4-6-2 3m7 1-2 1m14 8 13-3-5 2 9 1m-75 11 8 5m-3-5 6 5m20 1 4 2 5-3m-1 2 7-4" strokeWidth=".67"/>
      <path d="M109 102q1-6-8-6m11 4q2-5 9-6" strokeWidth=".7"/>
      <path d="M79 80q6-10 15-4m30-4q8-6 16 1M83 85q7-9 17 0-10 8-17 0Z"/>
      <path className={styles.wink} fill="#81bf91" d="M122 81q6-11 18-3-8 9-18 3Z"/>
      <path strokeWidth="3" d="m92 83 .5 4"/>
      <path className={styles.wink} strokeWidth="3" d="m130 77 .6 4"/>
      <path fill="currentColor" d="m107 88 9-1q-3 9-9 1Z"/>
      <path d="M112 91q-3 6-11 3m11-3q5 5 13 1M74 92l-20-5m25 9-27 1m29 2-18 6m83-17 28-9m-28 12 31-2m-30 5 26 6"/>
      <path fill="var(--sheet)" d="M82 98q33 13 64-6-24 37-64 6Z"/>
      <path strokeWidth=".9" d="m92 102 2 4m6-2 1 6m6-5 .5 7m7-7 .5 7m7-9 .5 8m7-10 1 6m6-8 .5 4m-47 9 7 5m-7-2 3 3m43-9 7-3m-5 6 5-3"/>
      <path d="M73 75q2-4 6-6m3 4 6-4m-5 2-4 4m13 2 3 1m-5-2 3-1m12 0 2 4m-5 4-4-6m27-2-4 6m9 4 4-1m5-12 6 7m-4-2 3 6m4-5-2-6M85 97l-12-2m7 3-7 1m6 6-3 1m6 2-4 1m9 3-3 1m8-1-7 4m51-5 11-4m-9 5 6-1m4-9 6-2m-28 23 7 4m-4-1 4 6m6-13 5 9" strokeWidth=".52"/>
      <path d="M82 113q7 9 25 8m11 0q23 0 33-11m-55 10-5 11 19-4 19 7-3-14m-19 1q8 3 5 8"/>
      <path d="M90 118q9 1 19 7l20-8-2 15-16-3-18 6Z" fill="#187f84"/>
      <path d="m97 123 5 2-4 4m24-6-6 3 6 2m-28 9 8-3m9 5 4-5" strokeWidth=".7"/>
      <path d="M106 123q3-4 8 1l-1 6-6 1Z" fill="#ec8f2d"/>
      <path d="m74 106-11-4m27 10-9-6m57 3 12-8m-10 6 13-6m-64-9-5-3m7 5-11-1m41-19 4-6m-28 9-6-7m4-1-8-2m59 3-2-5m-72 4-4-9m79 7 3-5" strokeWidth=".63"/>
      <path fill="#dc6d27" d="m56 134-11-53 6-2 10 54Z"/>
      <path fill="#298695" d="M45 82q-14-5-8-24 2 8 8 10t6 11Z"/>
      <path d="M39 62q3 6 8 7t4 9l-6 3-3-10Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m45 82 6-3 3 9-7 2Z" fill="#ffdb73"/>
      <path d="m46 89 6-2m-7-2 7-2M39 70q-1 6 3 8"/>
    </g>
  );
}

function Photographer() {
  return (
    <g>
      <path fill="var(--sheet)" d="M79 167l2-28q0-22 9-32-13-3-17-15l4 1-6-7 5 1q-2-17 20-24C87 55 64 16 78 12c12-4 24 27 28 49l6-1c0-20 11-55 22-51 13 6-5 44-12 53q18 1 22 19l6-2-4 6 5 1-8 6q-4 12-13 13l20 33 5 27Z"/>
      <path d="M80 15q-6 11 18 46L86 52 76 31Zm33 45 5-30q0-15 15-21-9 7-9 24Zm-21 7q-21 19 9 33l11 2 12-2-23 11-18-6-11-19 5-2Z" fill="url(#pen-shade)" stroke="none"/>
      <path fill="#ed9383" d="M99 60Q72 18 80 18q9-1 22 41Zm16 0q7-46 16-44 6 2-12 44Z"/>
      <path d="m80 24 7 13m-7-9 8 14-3-3 10 14m35-34-7 18 2-2-5 13m-24 17 3-1-6 5m2 2-8 4 3-3m-8 15 1 4m6 1 3 4m0-3 4 4m31-31 5 1m2 3 6 7-1-4 3 5m-12 7-4 4m10-4-5 4m-18-23 3 5-1-4 2 3" strokeWidth=".65"/>
      <ellipse cx="88" cy="91" rx="5.5" ry="2.7" stroke="none" fill="#ed8764" opacity=".7"/>
      <ellipse cx="129" cy="87" rx="5.5" ry="2.7" stroke="none" fill="#ed8764" opacity=".7"/>
      <path d="m98 65-5 4m16-9-3-4 6 4m15 5 9 6M84 81q6-6 11 0m23-3q5-6 11-1"/>
      <ellipse cx="92" cy="85" rx="2.6" ry="4" fill="currentColor"/>
      <ellipse cx="124" cy="82" rx="2.6" ry="4" fill="currentColor"/>
      <path d="M88 88q-4 2-9 1m4 5-19-2m21 4-18 4m63-10 25-5m-23 8 22 2m-51-3 6 1-3 3Zm3 4q-1 5-6 2m6-2q1 4 7 1"/>
      <path strokeWidth=".85" d="m92 83 .2 1m32-4 .2 1" stroke="var(--sheet)"/>
      <path d="M83 102q23 9 53-4l7 10 10 8 1 44H73l2-46Z" fill="url(#coat-check)"/>
      <path d="m88 104 11 37 20 2 10-40-19 7Z" fill="#fcae37"/>
      <path d="m85 99 23 9-10 9Zm24 9 24-9-9 16Z" fill="#14837e"/>
      <path d="M103 94q3 5 7-1l-3-1Z" fill="#c24f48"/>
      <path d="m97 89 3-4m10 17 5-2m-5 1 2-2m6-5 10 2m-7-4 14 1M95 98l-13 5m14-5-9 2" strokeWidth=".65"/>
      <path d="m81 102-13 15 16 14m55-31 16 10-7 21m-65-21 8 5-7 2 8 8m45-15 4 4-6 3"/>
      <path d="M105 63q6 0 8 3m-21 0-5 4m4 0-7 5m5-1-6 3m2 1-3 5m6 4 1 3m6-7 1 4m-1 4 2 2m24-5 3-3m13-7-3-6m3 5 3 6m-22-6-3 5m-26-39-5-9m5 6-5-12m44-4-4 10m1-1-3 9m-38 56 4 5m-3-6-6-7m28-16-2 5m-3-4-1 4" strokeWidth=".54"/>
      <g className={styles.camera}>
        <path d="m93 113 3-8 16-1 4 7 14-1 2 27-47 3-3-26Z" fill="var(--sheet)"/>
        <path fill="#285577" d="m83 119 46-4 2 17-47 3Z"/>
        <circle cx="106" cy="124" r="11.5" fill="var(--sheet)"/>
        <circle cx="106" cy="124" r="8.4"/>
        <circle cx="106" cy="124" r="5.5" fill="#138681"/>
        <path d="M94 123q-1 11 12 13c11-1 12-10 11-18q5 16-7 20l-15 1Z" fill="url(#pen-cross)" stroke="none"/>
        <path d="m99 132 2 2m4-20 5 1m6 8 1 4m-28 4h4M87 135l4 1m29-2 7-1m-45-15 2-2 3 1m12-8 8-2" strokeWidth=".65"/>
        <path d="M101 123q1-5 5-5l-1 3Z" fill="white" stroke="none"/>
        <path d="m100 109 9-1m10 5 6-.5m-23 11q1-4 4-4"/>
        <path fill="var(--sheet)" d="M77 129c-11-12 5-20 13-13q4 6-1 12t-12 1Zm51-1c-9-8-5-18 5-17s15 12 5 17Z"/>
        <path d="m81 116 1 4m5-4v4m43-7-.4 4m6-4-.4 5"/>
      </g>
    </g>
  );
}

function Projectionist() {
  return (
    <g>
      <path fill="var(--sheet)" d="M66 165c11-26-8-64 7-94 10-21 42-26 60-14 16 11 14 38 28 43 12 4 24-12 30-6 7 8-11 27-26 28l13 42Z"/>
      <path d="M82 61q-21 27 9 58l5 37-26 2 3-19q7-9 0-17 1-22-3-32l4-20Zm46 6q9 23 29 40l-4 11-3-5 13 37-25 8Z" fill="#bfb4dc" stroke="none"/>
      <path d="M74 68q-7 19 12 36l-8 41-5 15-1-56-3-20Zm36 21 2-3 5 11-8 2Zm25-7q25 28 47 17l-10 7-16 5-12-6Z" stroke="none" fill="url(#pen-shade)"/>
      <path d="M73 77c9 4 23-2 44-13l16-7-7-8-52 16Z" fill="url(#pen-cross)" stroke="none"/>
      <path fill="#503770" d="M84 58 65 25q-3-5 4-7l47-11q4-1 4 4l1 37Z"/>
      <path d="m79 47 42-10 1 10-39 10Zm-9 13q0-4 25-10l36-7q9 0 4 5l-60 16q-6 1-5-4Z" fill="var(--sheet)"/>
      <path d="m68 24 51-13-1 25-11 1-7-8-6-2-7 7-10 1Z" fill="url(#pen-cross)" stroke="none"/>
      <path d="m70 22 44-12-14 6-20 6 7 10-8 6Z" fill="#887cc2" stroke="none"/>
      <path d="m80 46 40-9 1 10-38 9Z" fill="#eb7042"/>
      <path d="m68 55q-3-7-13-4l12 9 13-4-1-13q-10 2-11 12Z" fill="#117b76"/>
      <path d="m90 61 37-12m-45 9 16-4m-23 6-5-1m14-18 2 3m40 16 10-3m-57 27 3 15m2-7 1 6m62-9 3 5m-8-1 4 7m5-2 6 5m-7-3 4 9m11 2 11-6m-14 9 10-4m-38-49 5 5" strokeWidth=".6"/>
      <path d="M73 24q9-4 25-6m16-6v12M85 42l-8-15m7 8-2-8" strokeWidth="1"/>
      <path d="m102 38 2-19 13 2-2 19Z" fill="var(--sheet)"/>
      <path d="m105 24 1-1-.4 4m4-4q3-1 1 4-3 1-1-4Zm4 1-8 11m7-4q-4 5-1 4t-1-2" strokeWidth=".9"/>
      <path d="M76 35l-5-11 11-2m1 22 1-5m5 3-2-8m3 6-2-8m6 8-1-4m3 3v-6" stroke="#faf3d3" strokeWidth=".67"/>
      <path d="M111 52q16-6 25-4M86 58q11-5 19-5m-28 4 10-4" strokeWidth=".8"/>
      <path d="M84 74q5-5 11-4m20-3q6-3 12 1m-35 21 4 7m-6-4 3 3m32-4 3-8m-1 13 4-8" strokeWidth=".78"/>
      <path d="M88 85q10 5 11-3m14-3q5 6 13 2" stroke="#766085" strokeWidth="1.8"/>
      <path d="m143 111 16 31-2 8-13-16Z" fill="url(#pen-cross)" stroke="none"/>
      <g className={styles.peek} fill="currentColor">
        <ellipse cx="92" cy="77" rx="3.8" ry="6"/>
        <ellipse cx="121" cy="74" rx="3.8" ry="6"/>
      </g>
      <ellipse cx="109" cy="88" rx="4.5" ry="6"/>
      <path d="M76 81q-4 9-2 18m3-9v6m67-15q4 12 12 16m-5-5 7 2m18 8 8-5" strokeWidth="1"/>
      <g transform="rotate(-6 110 125)">
        <path d="M78 113h66v43H78Z" fill="var(--sheet)"/>
        <path d="M78 113h66v9H78Z" fill="var(--wash)"/>
        <path d="m84 113 6 9m8-9 6 9m9-9 6 9m9-9 6 9" strokeWidth="4"/>
        <g className={styles.clapper}>
          <path d="M78 103h66v9H78Z" fill="#ffbb43"/>
          <path d="m90 103-6 9m20-9-6 9m21-9-6 9m21-9-6 9" strokeWidth="4"/>
        </g>
        <path d="m88 131 45-1m-46 10h47m-31-9v8m14-8v8" strokeWidth="1"/>
        <path d="M82 117c-16-13-24 7-9 12 9 3 15-7 9-12Z" fill="var(--sheet)"/>
      </g>
    </g>
  );
}

function Reader() {
  return (
    <g>
      <path d="M140 130c47-5 59-38 38-54-10-9-23 4-12 9q7 2 8-3c-5-2-5 3-1 6 18 17-14 31-33 31Z" fill="#df9063"/>
      <g className={styles.reader}>
        <g transform="translate(59 14) rotate(-7 54 68)"><Dormouse /></g>
      </g>
      <path d="M65 98q21-9 49 5 25-13 53-8l-4 50-97 1Z" fill="#246f70"/>
      <path d="M66 93q29-6 48 8 18-12 49-10l-2 42q-22-4-46 7-19-11-47-6Z" fill="#fff3d6"/>
      <path d="m70 97q26-3 40 6m8-1q19-11 41-8m-46 8 2 37m-41-37 18 1m-19 3 30 3m-28 2 14 2m44-11 22-3m-31 9 32-4m-20 7 14-1" strokeWidth=".8"/>
      <path d="M147 92q3-1 8-1v23l-4-5-4 5Z" fill="#c8374c"/>
      <path d="M78 94q-1-9 8-8t8 10q-9 8-16-2Zm56-1c4-15 21-7 15 3q-9 5-15-3Z" fill="#fff1cf"/>
      <path d="m83 95 .5 3m4-4 .5 5m52-5 .5 3m4-3 .5 3" strokeWidth=".8"/>
    </g>
  );
}

const collections = [
  { id: "art", title: "Art & puzzles", href: "/fun-stuff", Illustration: Grin },
  { id: "me", title: "Me", href: "/misc/me", Illustration: Photographer },
  { id: "horror", title: "Horror movies", href: "/misc/horror-movies", Illustration: Projectionist },
  { id: "reading", title: "Reading", href: "/misc/reading", Illustration: Reader },
];

function Folder({ id, title, href, Illustration }: typeof collections[number]) {
  return (
    <Link className={styles[id]} href={href} aria-label={title}>
      <svg viewBox="0 0 240 236" fill="none" stroke="currentColor" strokeWidth="1.18" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M19 213q-4 11 6 12l186 6 14-3 6-97-9 22Z" fill="url(#pen-shade)" stroke="none"/>
        <path d="M31 225q119 2 180 3l12-3m-30 5 24 1 6-1m-105-3-76-1" strokeWidth=".64"/>
        <path fill="var(--wash)" d="m15 111 1-26q0-5 5-5l50-1q5 0 8 5l6 8 132-1q7 0 7 7l-4 117q0 5-5 5H25q-8 0-8-7Z"/>
        <path d="M16 92q41-4 64-4l5 6h138v99L24 217Z" fill="url(#pen-shade)" stroke="none"/>
        <path d="m19 100 47 2 26-5 116-2-4 50-172 8Z" fill="url(#pen-cross)" stroke="none"/>
        <path d="M22 86h20m-20 4h13m148 6 27-1" strokeWidth=".85"/>
        <g className={styles.slips}>
          <path fill="var(--sheet)" d="M27 159 23 69l67-6 7 86Z"/>
          <path fill="var(--sheet)" d="m133 144 12-82 69 7-8 81Z"/>
          {id === "art" ? <path d="m31 77 4 4-3 5-4-4Zm4 43 5-6q-10-7-8-11a7 7 0 0 1 11 2q10-11 11 1 0 4-13 13Z" fill="var(--wash)"/> :
            id === "reading" ? (
              <g strokeWidth=".77">
                <path d="M31 75l23-2m-22 7 37-4m-36 8 21-2m-20 7 34-3m-33 8 27-2m-26 7 18-2m121-22 28 3m-21 3 20 2m-16 3 12 1m-15 3 19 2m-23 2 16 2"/>
                <path d="M48 71l10-1 4 33-6-7-5 8Z" fill="#e6ad32"/>
              </g>
            ) : id === "horror" ? (
              <g>
                <path d="m151 72 56 6-6 58-56-5Z" fill="var(--wash)"/>
                <path d="m159 78 40 4-2 22-41-3Zm-3 28 40 3-2 20-40-3Z" fill="var(--sheet)"/>
                <path d="m155 76-6 51m54-46-6 50" strokeDasharray="2 5" strokeWidth="3"/>
              </g>
            ) : <g strokeWidth="1.2">
              <path d="m32 78 50-5 5 37-51 5Zm117-8 58 6-6 39-56-7Z"/>
              <path d="M148 103l19-17 8 11 12-6 13 19Z" fill="#31848f"/>
              <path d="M38 107l14-15 19 14-15 6Z" fill="#7e9e3f"/>
              <circle cx="181" cy="80" r="4" fill="#eaa138" stroke="none"/>
              <path d="m148 100 19-15 8 11 11-6 15 19m-23-32q-1 7 5 6t-5-6M41 101q6-11 13-2l3-3 16 12"/>
            </g>}
        </g>
        <g className={styles.garden}>
          <Sprig transform="translate(181 129) rotate(20) scale(1.38)"/>
          <Sprig transform="translate(62 129) rotate(-37) scale(.76)"/>
          {id === "art" && <Rose x={192} y={93} angle={10} scale={.84}/>}
        </g>
        <g className={styles.friend}><Illustration/></g>
        <g className={styles.stars}>
          <path d="M41 37q0 8 7 9-7 0-8 8 0-7-6-9 6 0 7-8Zm140-13q1 10 8 10-7 0-9 9 0-8-6-10 6 1 7-9Zm-19 28v8m-4-4h8m-107 0v7m-4-3h8"/>
          <path d="m35 27-4-6m15 7 2-5m137 24 4-4" strokeWidth="1"/>
        </g>
        <g className={styles.flap}>
          <path d="M9 127q-1-6 6-6l92 3q13 1 25-2l89-6q10-1 9 6l-8 95q-1 6-8 6l-189 1q-8 0-9-6Z" fill="var(--paper-front)"/>
          <path d="m14 129 5 87 5 6 181-3 13-5 10-90-9 24-7 60-102 8-79-3-8-41Z" fill="var(--wash)" stroke="none"/>
          <path d="m10 125 75 2-45 6-18 1 9 29-14 7Zm148 6 68-10-12 30-11-19Z" fill="#fff2bd" fillOpacity=".46" stroke="none"/>
          <path d="M14 129l5 86 4 6 48-2-44-7-2-25-5-9Zm119 91 84-4 6-64-9 28-3 29Z" fill="url(#pen-shade)" stroke="none"/>
          <path d="m15 129 207-7-7 94-189 2Z" fill="url(#dry-brush)" stroke="none"/>
          <path d="m13 126 92 3q13 1 27-2l91-6m-203 83 2 15 177-1m17-16-1 14h-7m-184 2 6-6m-1 6 6-6m-1 6 6-6m168-85 11-1" strokeWidth=".9"/>
          <path d="m60 153 127-1-3 42-124 2Z" stroke="none" fill="url(#pen-cross)"/>
          <path d="m19 140 2 17m-4-12 2 17m5 30 3 12m9 10q30 1 54 0m-44 3 85-1m68-2 13-1 4-38m-3 10-1 12m9-48 3-17m-5 5-1 8m-5-14-21 1m-88-4q18 3 49-1m-116 3 40 1m-28 3h16" strokeWidth=".69"/>
          <path d="M58 149q60 2 124-1l-1 42-123 1Z" fill="var(--sheet)" strokeWidth="1.2"/>
          <path d="M61 152q44 2 117-1v36l-116 1Zm-3 16-1 24 37-1m85-31 2-9m-5 41 7-1" strokeWidth=".57"/>
          <g strokeWidth=".78" stroke="var(--ink-line)">
            <path d="M51 148q-15 3-15 19t13 25m139-44q17 4 16 21t-13 23M40 192q-4-7 0-12m158-21q0-6-5-8" fill="none"/>
            <path d="M36 167q7-13 15-8-4 6-15 8Zm1 7q-10-1-8-13 6 3 8 13Zm7 13q3-12 10-13-1 9-10 13Zm159-22q-8-11-14-5 2 7 14 5Zm-1 12q11-4 9-14-8 4-9 14Zm-4 9q0-10-9-11 0 8 9 11Z" fill="var(--wash)"/>
            <path d="m40 164 7-4m-14 6 3 6m10 11 5-6m148-14-6-3m15 8-4 5m-9 7 1 2" stroke="#fff4cf"/>
            <path d="m38 153 4-3m-3 4 4-2m152 36 6-6m-2 6 3-3M20 165l4 26m-3-15 3 10m-6-44 4 38m6 34 36 4m81-1 31-1m-84-21-27 2M125 147l27-1m48-8 17-2m-25 72 21-3m-123-3 17 1m-75-67 11-1" opacity=".67"/>
          </g>
          <path d="M62 153h10m95 33h10" fill="var(--wash)" strokeWidth="1"/>
          <path d="m62 155-1 28m10-29 48-.4m1 32 14-.3m45-31 1 17m-4 17-13 1" strokeWidth=".43"/>
          <g transform="translate(120 202)">
            <path d="M-5 5q-16 1-28-2l-8 2m47-1 29-2 9 2" strokeWidth=".84"/>
            <path d="m-31 3-7-4 4 4-4 4 8-3m59-2 7-4-3 5 5 3-9-2" fill="var(--wash)" strokeWidth=".72"/>
            {id==="art" ? <Rose x={0} y={0} scale={1.07}/> : id==="me" ? (
              <g strokeWidth=".9"><circle r="8" fill="#ebb440"/><circle r="5.8" fill="var(--sheet)"/><path d="M0-8q-4-5 0-5t0 5M-4-2 0 0l2-4"/></g>
            ) : id === "reading" ? (
              <g strokeWidth=".86">
                <path d="M-11-5Q-7-8 0-4q5-4 11-1V6Q5 4 0 7q-5-3-11-1Z" fill="var(--sheet)"/>
                <path d="M0-4V7m-8-9 5 1m-5 2 5 1m6-3 5-1M3 2l5-1"/>
              </g>
            ) : <path d="M5-8C-12-9-11 11 3 9l4-3C-5 8-4-6 5-8Z" fill="#ffd065"/>}
          </g>
          <text x="120" y="176" fill="currentColor" stroke="none" textAnchor="middle" fontSize={id === "horror" ? 16 : 18} fontStyle="italic">{title}</text>
        </g>
      </svg>
    </Link>
  );
}

export function Folders() {
  return <nav className={styles.folders} aria-label="Collections">
    {collections.map(collection => <Folder key={collection.id} {...collection} />)}
  </nav>;
}
