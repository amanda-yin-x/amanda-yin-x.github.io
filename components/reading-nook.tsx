import { Dormouse } from "./dormouse";
import { Rose, Sprig } from "./pen";
import { Sketch } from "./sketch";
import styles from "./reading-nook.module.css";

function Lamp() {
  return (
    <g>
      <path className={styles.glow} d="M293 82l70-2 25 95q-78 39-187-25Z" fill="#ffcd65" stroke="none"/>
      <path d="M304 168q1-6 15-9l6-8 2-70h7l1 69 6 8q16 3 17 10Z" fill="#d6973b"/>
      <path d="m327 92 6-1 1 61 6 6 10 2-9 3-11-9Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m326 147 8 .2m-16 13q16 4 27 0m-37 4 44 1m-35-6 8-6m3-50 1 32" strokeWidth=".7"/>
      <path d="M328 44c-12-8-7-14 1-9 8-8 13 3 2 9Z" fill="#cf384c"/>
      <path d="M296 89q34-14 70-1-36 16-70 1Z" fill="#da984c"/>
      <circle cx="330" cy="89" r="9" fill="#ffedaf"/>
      <path d="m329 104-1 7m-14-9-5 7m36-8 4 6" stroke="#e5ac43" strokeWidth="1.6"/>
      <g className={styles.chain}>
        <path d="M353 89q-2 14 0 30" strokeDasharray="1 2" strokeWidth="1.8"/>
        <path d="m353 116 4 8-4 7-5-7Z" fill="#b83d41"/>
      </g>
      <path d="M309 46q20-8 42 0l18 42c-8 8-15-2-20 2q-7 6-18 0-9 8-23 1-11 4-16-2Z" fill="#15887e"/>
      <path d="m330 43 1 47q-9 8-23 1l11-48Zm14 1 5 46 12-1-12-42Z" fill="#74cbb3" strokeWidth=".94"/>
      <path d="m351 48 18 39-10 2Zm-42 1-16 39 10 2Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m304 69 7-19m9 2-8 31m23-33 1 31m13-29 6 26M306 93l-1 5m44-6 2 5m-19-7v6" strokeWidth=".7"/>
      <path d="M307 48q26-8 44-1m-54 36q36-9 68 0" stroke="#ffca60" strokeWidth="2.4"/>
      <path d="M306 45q15-10 45 0m-59 44q40-8 77-1" strokeWidth=".7"/>
      <Rose x={329} y={67} angle={-12} scale={.78}/>
    </g>
  );
}

function OpenBook() {
  return (
    <g>
      <path d="M102 138q48-23 104 11 43-30 100-12l18 70q-55-4-105 15-14 10-28 0-44-18-103-13Z" fill="#237f81"/>
      <path d="m95 200-6 9q64-5 102 13 15 9 28 0l77-17-24-11-78 12Z" fill="url(#pen-cross)" stroke="none"/>
      <path d="M105 135q48-22 101 13 43-30 98-13l12 65q-52-4-107 17l-6 1q-49-19-108-14Z" fill="#edc58e"/>
      <path d="M102 178l-5 20q46-4 99 13m24-1q50-17 90-13m-84 10 67-13m-92 21q-50-20-102-14m12 0 51 5m143-42 7 30m-11-8 8 1" strokeWidth=".82"/>
      <path d="M206 149q-44-37-98-21l-8 65q57-9 106 24 39-27 105-25l-10-65q-51-15-95 22Z" fill="#fff4da"/>
      <path d="M206 149q17-15 32-18l-18 13-5 63-9 10-6-6-2-64-24-17Z" fill="url(#pen-shade)" stroke="none" opacity=".52"/>
      <path d="m206 150 .5 63m4-4 2-51m-10-8 2 56m-89-77-8 55m185-55 9 54" strokeWidth=".7"/>
      <path d="M142 192q10-1 18 4l-3 36-8-10-9 5Z" fill="#d13c54"/>
      <path d="m145 194-2 27m12-23-1 24" strokeWidth=".65" stroke="#ffce78"/>
      {[-1, 1].map(side => (
        <g key={side} transform={`translate(206 0) scale(${side} 1)`}>
          <path d="M16 156q28-20 62-16m-61 22q30-20 54-16m-55 22q34-20 64-17m-65 23q31-19 44-16m-43 21q32-16 67-16m-64 22q28-16 61-16m-65 24q35-22 66-18m-64 24q20-13 43-16" strokeWidth=".91" strokeDasharray="11 2 6 3 6 2 1 3"/>
          <path d="M17 149q34-21 64-16M12 197q42-21 73-18" stroke="#b8804d" strokeWidth=".67"/>
        </g>
      ))}
      {/* A leaf rotates around the binding, showing a tiny printed heart on its reverse. */}
      <g className={styles.leaf}>
        <path d="M206 149q43-38 95-22l8 61q-59-4-103 29Z" fill="#fff9e9"/>
        <path d="m206 149 12-9-7 69-5 7Z" fill="url(#pen-shade)" stroke="none"/>
        <path d="M222 151q33-23 70-17m-71 22q25-18 52-17m-52 23q27-20 71-18m-71 23q30-18 52-16m-54 22q44-23 72-20" strokeWidth=".93" strokeDasharray="6 3 16 2 9 4"/>
        <path d="M259 165c-7-6-15 2-1 9 9-10 7-17 1-9Z" fill="#db4152"/>
        <path d="m255 170-20 6m27-9 18-3" strokeWidth=".72"/>
      </g>
      <path d="M202 216q6 7 12-1m-45 1-21-5m72 9q40-15 94-16" stroke="#f9d98a" strokeWidth=".85"/>
    </g>
  );
}

export function ReadingNook() {
  return (
    <Sketch name="reading" viewBox="0 0 420 252"
      label="A bespectacled Dormouse nods off over an open book. A page turns beneath a green reading lamp.">
      <path d="M15 223q67-17 127-12l62 10 77-11 122 4-49 10-112-1-65 10-86-13Z" stroke="none" fill="url(#pen-shade)"/>
      <path d="M12 220q64-4 146 1m57 6 46-7m58-1 79-3m-264 10h32m132-2h34" stroke="var(--ink)" strokeWidth=".9"/>
      <Lamp/>
      <path d="M268 189h113q9 0 6 21H265Zm-10-21 111-2-1 19-107 4Z" fill="#fff1ce"/>
      <path d="M265 189h115q17 0 10 25H268v-6h116l-1-14H264Z" fill="#745393"/>
      <path d="m263 167 110-4v5l-105 3 2 14 106-3v6l-113 2Z" fill="#c95845"/>
      <path d="m284 179 71-4m-35 7 47-4m-41 25 48-1m-73-3 60-2m-20-18 19-2m-3 11v-5m5 5v-5m10 6v5m5 0v-5" strokeWidth=".72"/>
      <path d="m374 188 4-14 10 8-6 11q-7 2-8-5Z" fill="url(#pen-cross)" stroke="none"/>
      <Sprig transform="translate(381 211) rotate(7) scale(1.24)"/>
      <Rose x={381} y={198} angle={-12} scale={1.16}/>
      <Rose x={392} y={182} angle={28} scale={.69}/>
      <path d="M170 161q-54-18-72 5c-24 17-32-10-24-19 12-15 28 8 12 8 7-16-19-2-4 7q8 7 22-7 26-22 68-6Z" fill="#cd834d"/>
      <path d="m77 150 5 11m13 4 2 4m3-8 3 4m-1-7 4 4" strokeWidth=".75"/>
      <g className={styles.sleep}>
        <g transform="translate(138 36) scale(1.24)">
          <Dormouse/>
        </g>
      </g>
      <path d="M152 130q0-15 13-12t9 17q-16 4-22-5Zm86-3q7-18 16-10t3 15q-12 6-19-5Z" fill="#fff1ce"/>
      <path d="m159 130 1 4m5-3 .5 3m78-9-1 6m7-8-1 7" strokeWidth=".85"/>
      <OpenBook/>
      <path d="M19 208q37-7 81-2-4 12-37 10-34 0-44-8Z" fill="var(--china)"/>
      <path d="M82 175q33-8 4 23l-5-3q22-14 3-13ZM33 174l54-2q-3 34-28 36-23-3-26-34Z" fill="#f0a2a8"/>
      <path d="M33 174c-1-7 51-7 54-2 1 8-53 8-54 2Z" fill="#fff4de"/>
      <path d="M39 175q22-7 42-1-19 6-42 1Z" fill="#9b492a"/>
      <path d="M36 181q16 38 47 9-32 34-47-9Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="M35 180q24 5 51-1m-49 6q20 5 45-1" strokeWidth="1.6" stroke="#f8d58b"/>
      <path d="m59 188 5 6-4 5-6-5Z" fill="#c82f46"/>
      <path d="M25 206q34 8 69 2" strokeWidth=".88"/>
      <path className={styles.curl} d="M49 162c-9-14 15-18 3-31m8 32c16-13-10-22 5-36" pathLength="1" stroke="var(--ink)" strokeWidth="1"/>
      <g stroke="var(--ink)" strokeWidth="1.15">
        <path className={styles.firstZ} d="m109 84 14-3-10 16 14-3"/>
        <path className={styles.secondZ} d="m85 62 19-5-13 22 18-4"/>
        <path className={styles.thirdZ} d="m64 35 22-6-15 28 23-6"/>
        <path className={styles.stars} d="M120 28q1 10 8 10-7 2-8 10-2-9-9-10 8-1 9-10Zm132-12q0 9 7 10-6 1-7 9-1-8-7-9 7-1 7-10ZM37 83h9m-4-5v10m344 19h12m-6-6v13"/>
      </g>
    </Sketch>
  );
}
