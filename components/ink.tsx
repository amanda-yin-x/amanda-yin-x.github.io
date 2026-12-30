import { Rose, Sprig } from "./pen";
import { Painter, BrushStrokes, Paintbrush } from "./rabbit-painter";
import { HomeQuote } from "./home-quote";
import { links } from "@/lib/links";

const profiles = [
  { label: "LinkedIn", href: links.linkedIn, drawing: <g>
    <path fill="#efaa44" d="M7 24c3-4 19-5 21-2 2 2-15 5-21 2 1 17 20 15 21-2m0 2c8-8 10 6-3 7M10 32C0 36 9 40 22 39c12-1 14-7 4-6M15 19c-5-3 4-4 0-8m5 7c-3-2 4-4 1-6"/>
    <path fill="#b62749" d="M16 30q-4-4 1-2 4-4 2 1l-2 3ZM11 24q6-2 13-1"/>
    </g> },
  { label: "GitHub", href: links.github, drawing: <g>
    <path fill="#41a2a4" d="m9 21 6-1c3-1-4-6 2-7 6-2 2 7 5 6l6-1 1 7c-8-3-6 9 1 4l1 7-7 1c2 8-8 7-5 1l-7 1-1-7c0-3-6 4-6-1-2-6 5-3 5-4Z"/>
    <path d="M14 36l3-.5m9-15-2 .5M14 34v-1" stroke="#fcf6cb"/>
    <path d="M13 38l4-7m-1 6 2-3m7 2 3-5m0 4 2-3" strokeWidth=".75"/>
    </g> },
];

export function SocialCards() {
  return (
    <div className="discover">
      <HomeQuote />
      <nav aria-label="Social profiles">
        {profiles.map(({ label, href, drawing }) =>
          <a key={href} href={href} aria-label={label}>
            <svg viewBox="0 0 40 54" fill="none" stroke="#33202b" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path fill="url(#pen-shade)" stroke="none" d="M4 5 39 4 39 52 36 54 3 53Z"/>
              <path fill="#fff9eb" d="M4 2 36 2.5Q39 2 38 6L37.5 49Q38 52 35 52L5 51.5Q2 52 2 49L2.5 5Q2 2 4 2Z"/>
              <path d="m7 6 1.5 2.2L7 11 5.5 8.2Zm26 37 1.5 2.5L33 48l-1.5-2.5Z" strokeWidth=".65" fill="#df2548"/>
              <path strokeWidth=".55" d="M5 13 5 48l23 1M12 5h23l-.4 34M7 46l4-4m-1 4 2-2M31 8l-2 2m4-2-3 4" opacity=".72"/>
              {drawing}
            </svg>
            <span>{label}</span>
          </a>
        )}
      </nav>
    </div>
  );
}

export function Rabbit() {
  return (
    <Painter>
    <svg className="rabbit" viewBox="0 0 214 146" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.12" strokeLinecap="round" strokeLinejoin="round">
      {/* Hatching falls away at the edges, leaving the page as the sky. */}
      <path d="M7 129q26-9 71-7l-4-4q65-8 110 6l21 7-51-4 4 5-78-2 4 6-51-6Z" fill="url(#pen-shade)" stroke="none" opacity=".75"/>
      <path d="M23 125q23-7 78-3l26 6-70 2Zm91-7 43-5 27 13Z" fill="url(#pen-cross)" stroke="none"/>
      <g stroke="#30222b">
        <path d="M99 118l2-62c1-34 56-39 59 4l-1 57Z" fill="#e4ac52"/>
        <path d="M104 114l1-56c2-30 50-32 50 4l-1 52Z" fill="#fff0c7"/>
        <path d="m106 53 11-11 3 2 13-8 12 5-13 2-4 5-8-1-8 12-6 6Z" fill="#93d9de" stroke="none"/>
        <path d="m106 79 11-13 5 3 12-15 4 5 4-1 12 15v18h-48Z" fill="#7196ba" stroke="none"/>
        <path d="m117 79 17-25-2 12 5-4 7 8 2-2 8 10-14-5-8 2-4-4Z" fill="#325c83" stroke="none"/>
        <path d="m127 63 7-10 6 7 2-1 4 6-8-4-1 3-3-6Z" fill="#fff9df" stroke="none"/>
        <path d="m106 92 1-18 7-11 4 15 5-4 7 9 11-2 10-10 3 6v14Z" fill="#649242" stroke="none"/>
        <path d="m106 89 21-3 27-1v28l-48 1Z" fill="#4cb5b4" stroke="none"/>
        <path d="m106 99 9-10 12-2 1 12 4-12 14-1 4 20 4-19v25l-19-7-8 4-6-6-12 4Z" fill="#236886" opacity=".66" stroke="none"/>
        <path d="m115 95 15-2-3 3 19 1-14 2 1 4-18-2Z" fill="#fff2ba" opacity=".6" stroke="none"/>
        <path d="M106 48h48v65h-48Z" fill="url(#dry-brush)" stroke="none"/>
        <path d="M159 49q16-23 24-6l1 85-26-11Z" fill="#138695"/>
        <path d="M163 52q9-14 17-9l.5 33-17.5 1Zm0 29 17 .5.5 40-18-7Z" fill="#74bdb5"/>
        <path d="M165 53q6-12 14-10l-2 5-9 9-2 18Zm0 30 15 1-12 3-2 24-2 2Z" fill="url(#pen-cross)" stroke="none"/>
        <path d="m162 116 21 8m-13-67q1 9-.5 16m5-27q-2 7 1 14t0 14m-6 15q-2 12 0 22m3-18q4 6 0 11t2 9m4-7v10m-19-57-1 53" strokeWidth=".54"/>
        <path d="M176 80q2-5 5 0l-1 11-5-2ZM158 61h6v4h-6m0 37 6 1v3l-6-1" fill="#e9a92b"/>
        <circle cx="177.5" cy="81" r="2.35" fill="#ffce44"/>
        <path d="m177 86 .4 2" strokeWidth="1.6"/>
        <path d="M102 117q24-3 55-1m-54-49q-1-15 8-25m30-7q12 4 16 20m-1 16-1 23" strokeWidth=".65"/>
      {/* The door, brass hinge and raised panels */}
      <path d="M101 118l1-61q2-24 28-25c19 0 30 13 30 30l-1 55-60 2m6-5 1-56q3-21 24-22t25 24l-1 53-49 1"/>
      {/* Distant ridges, birds and water */}
      <g strokeWidth=".77">
        <path d="m117 88 9-2m17 4 8 .3m-19 6 11-.5m-21 15h18m-2-6 5-.5" stroke="#fff3ca"/>
        <path d="m125 71 4-2m-5 5 6-4m-1 3 4-3m7 0 5 3-3-5m-35 11 6-5-4 6 7-2m24 6 4-3m-28 9v3m-3-4 1 4" strokeWidth=".56"/>
        <path d="m108 77 10-10 4 2 12-15 4 5 3-1 13 16m-34 3 14-23-1 11 4-2 6 7 3-1 7 6m-28-5 2 2 5-4m-13-19q3 0 4 3 2-3 5-2m13-2q2 0 3 2l3-1"/>
        <path d="m107 90 16-4h31m-19 4 12 1m-27 3h11m-9 3 17-1m-7 4h12m-26 4 7-1m18 5 10-.5m-38 2h20"/>
        <path d="m111 84 3-19 2 20m-7-7 5-7 4 9m-9 7 5-11 6 10m-4-2 6-12 4 10m-6-2 2-5v12m3-2 4-7 3 6m9 1 4-7 2 7m0-1 4-13 2 10m-5-3 3-5v13"/>
        <path d="m106 98 6-4 8 5-4 4-9-1m2-3 7 4m-10 5 8-1-3 6"/>
      </g>
      <BrushStrokes />
      <path d="M163 116q-10-31-4-50 5-25-15-36 8 2 13 10m-2-2q2-9 10-13" stroke="#43583b"/>
      <Sprig transform="translate(161 63) rotate(28) scale(.62)"/>
      <Sprig transform="translate(154 38) rotate(-41) scale(.53)"/>
      <Rose x={159} y={43} scale={.82} angle={-8}/>
      <Rose x={147} y={32} scale={.54} angle={28}/>
      <Rose x={165} y={31} scale={.47} angle={15}/>
      <Sprig transform="translate(160 118) rotate(-30) scale(.58)"/>
      <Sprig transform="translate(185 126) rotate(28) scale(.76)"/>
      <Rose x={188} y={115} scale={.52} angle={18}/>
      {/* Ears, cheek, whiskers, vest, forepaws and tail */}
      <path fill="#fff9e9" d="M64 70q-5-6 1-16l-4-1 5-2C55 45 38 16 46 14c8-2 22 23 25 33C68 27 72 4 79 8c6 4 1 31-3 39q12-4 17 7l7 5q3 3-2 5c2 5-6 10-13 10l3 5 7 12q7 19-3 28c15 4 8 8-6 7l-27 1q-20-4-12-24 2-7 12-16Z"/>
      <path d="M63 48q-21-31-15-31l6 5 12 23Zm9-4q-1-32 7-33 2 12-5 33Z" fill="#e79480" stroke="none"/>
      <path d="M65 51q-16-20-18-32l8 15 12 13m7 0 6-29-1 18-3 11m-11 9q2 13 19 16l-14 8-9-11ZM48 110q4 16 27 15l-14-8 11 2 10 6-18 2-13-2Z" fill="#b59573" fillOpacity=".5" stroke="none"/>
      <path d="M64 70q-3-9 2-13 0 8 11 15l-5 6Zm-10 29c-10 19 0 27 15 28l-12-11Zm18 6q14 1 7 15l-9 3 6-8Zm16-26q14 19-1 41l-8 3q10-8 8-25Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m61 71-12 23q11 7 22 5l6 6 10-8-1-20Z" fill="url(#coat-check)"/>
      <path d="M61 69q14 3 23 7l5-4-2 10-9-3-3 5-16-10Z" fill="#184c65"/>
      <path d="M78 81q9 3 12 6l-5 12-8 6Z" fill="#dfa12c"/>
      <path d="m52 89 22 6 5 4 8-5-1 5-9 6-6-6-21-2Z" fill="url(#pen-cross)" stroke="none"/>
      <path d="m58 87 4-10m1 12 4-9m2 7 1-4m-1 23-5 1m8-1-12 7m12-4-8 6m-14 2 4 5m3 1 6 2m6-65-1 3m4 0-1 3m1-1 2 3m2-3 3 4m-1-6 3 2m-7-13 2-3m1 3 2-3m0 4 2-2m-30-23 4 4m21-5-1 6m6 82-4 4m7-2-3 4" strokeWidth=".59"/>
      <path d="M65 49C56 38 42 12 50 21q11 13 17 29m6-5q-2-21 5-32 2 14-4 32M89 54q-3-2-5 0m4 3q-2 2 0 3t0-3m10 4-2-1 2 2m-2 4 12 1m-14-3 13-3m-15 6 12 5"/>
      <path d="m61 69 23 7 5-4q4 7-3 10l-26-8Zm-1 6-9 18q12 7 22 6l5 6 4-6 5-1m-19-20-7 16m12-15-6 18m11-16-5 16M86 98q11 9 3 22m-26-7q4-13 16-9 13 4 2 17 6 0 11 4m-20-3 9-1m5 2 1 2m10-3 2 3"/>
      <path d="M85 57q4-3 5 2-2 4-5 1Z" fill="#251822"/>
      <circle cx="88" cy="57.6" r=".74" fill="white" stroke="none"/>
      <path d="M98 61q6-2 8 1m-9 4 12 3M60 54l5-1m21 10 3-1M81 49q6-1 9 3m-17-8 2-7" strokeWidth=".56"/>
      <path d="M62 92q5 15 12 0" stroke="#ffe684" strokeDasharray="1.4 .9"/>
      <circle cx="61" cy="95" r="2.1" fill="#efa527"/>
      <circle cx="60" cy="102" r="6.1" fill="#f6b635"/>
      <circle cx="60" cy="102" r="4.5" fill="#fff8e0" strokeWidth=".65"/>
      <path d="m58 100 2 2 3-3m-3-1v.5m0 6v1" strokeWidth=".86"/>
      <path fill="#fff9e9" d="M53 113q3-6-2-7 0-6-6-4-5-6-8 0-6-1-5 5-6 3-1 7-1 6 5 5 2 6 8 2 7 2 8-4l3-2Z"/>
      <path d="M32 114q9 3 17-3l4-5q3 15-13 15Z" fill="url(#pen-shade)" stroke="none"/>
      {/* A wooden palette with the same ochre, lake blue and spruce green. */}
      <g strokeWidth=".93">
        <path d="M103 125q6-8 22-5c13 2 16 10 0 12l-15-1q-9-2-7-6Z" fill="#b87440"/>
        <path d="M103 124q2-7 21-6c13 1 17 9 3 11q-9 1-13-2c-3-1-14 3-11-3Z" fill="#f1c177"/>
        <ellipse cx="108.5" cy="123" rx="2.6" ry="1.4" fill="#844330"/>
        <path d="M112 126q2-5 6-2t-6 2Z" fill="#fff0a6" stroke="#c98931"/>
        <path d="M117 121q2-3 5 0t-5 0Z" fill="#43845f" stroke="none"/>
        <path d="M123 122q4-5 6 .2t-6-.2Z" fill="#2d809d" stroke="none"/>
        <path d="M126 126q1-2 5-1l-1 2-4 .4Z" fill="#d15135" stroke="none"/>
        <path d="m107 129 8 .5m13 3 7-3" strokeWidth=".5"/>
      </g>
      <Paintbrush />
      <Sprig transform="translate(27 123) rotate(-30) scale(.74)"/>
      <Sprig transform="translate(24 121) rotate(8) scale(.45)"/>
      <path d="M19 122l-3-11 4-2 3 13M13 124l1-5" fill="#fce4b1"/>
      <path d="M10 114q4-15 16-5-5 5-16 5Zm-3 6q4-9 11-2-5 3-11 2Z" fill="#e14734"/>
      <path d="m15 110 1-1m3-1 1 .4m-8 9h1" stroke="#fff7d3" strokeWidth="1.6"/>
      </g>
      <g strokeWidth=".77">
        <path d="m41 111 3-3m-5 9 4-3m5 1 2-4m7-5 3-4m-4 16 2-3m4 4 2-3m9-61-2 5m2 3 3-4m0 7 3-4m-4 54 4-5m-7 4 4-6m9-19 5 6m-23-8 12 4m-49 38 32-1m-4 4 36-1m-6-4 24-1m8-6 29 1m-13 4 18-1m14 6 27-1M8 125l34-2m-15-2-7-10q5 1 8 8l-1-11m160 14 6-11-3 10q4-8 9-8l-8 10m-81 8 7-1"/>
      </g>
    </svg>
    </Painter>
  );
}
