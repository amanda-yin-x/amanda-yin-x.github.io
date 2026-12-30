// Reused at two sizes: peeking over the folder and asleep above the open book.
export function Dormouse() {
  return (
    <g stroke="#352230" strokeWidth="1.28" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* Soft ears, with the far one just a little lower. */}
      <path d="M25 43C-7 52-5 5 19 8q16 0 18 17M72 27C84-3 112 13 107 32q-3 17-22 12Z" fill="#bb693a"/>
      <path d="M26 35C6 48 1 15 18 14q12 1 11 15M80 27c9-18 30-10 20 6q-4 7-12 6Z" fill="#fa988e"/>
      <path d="M8 30q-3-17 15-13c-9 2-11 10-9 17Zm88-11q10 9-3 16 5-9 3-16Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="M17 21q9 0 9 11M97 23q-5-6-11 5M11 9l-5 4m93 3 4 3m-5 23 5-3" strokeWidth=".76"/>
      {/* Forehead tufts, whisker pads and the cream bib. */}
      <path d="M21 45Q24 27 41 23l-3-5 11 3-3-6 11 6q28-3 33 22l5 6-4 1 5 5-5 1q6 17-14 22l8 18-63 1 8-20Q11 69 18 54l-5 1 4-6-3-1Z" fill="#d88a48"/>
      <path d="M30 38q10-12 24-12l-6 5 13-2-6 4 10-1q-7 4-8 14l-6-8-1 6-4-8Z" fill="#f7be6b" stroke="none"/>
      <path d="M18 57c0-8 9-16 17-11 8 3 9 9 18 9 11 0 12-14 25-11 18 8 14 29-9 32l-9 3-8 6-9-8C24 76 16 66 18 57Z" fill="#fff2ce" stroke="none"/>
      <path d="M20 39q7-11 12-12Q15 55 27 67l12 8-10-2-10-8-1-9-4-3Zm70 14 2 10-7 10-11 2q14-10 16-22Z" fill="url(#pen-shade)" stroke="none"/>
      <path d="m30 39 6-6m-2 6 6-5m-1 4 4-2m27 1 4 3m0-4 5 4m-1-6 6 7M44 29l-5 3m6 0-2 3m10 8 2-5m-6-11 4-3m12 1 9 4m-52 16-4 6m68-4 5 4" strokeWidth=".72"/>
      <ellipse cx="28" cy="60" rx="6" ry="3.1" fill="#eb8a72" opacity=".75" stroke="none"/>
      <ellipse cx="81" cy="58" rx="6" ry="3.1" fill="#eb8a72" opacity=".75" stroke="none"/>
      {/* The wire rims sit low enough to see the sleepy eyes. */}
      <path d="M27 48Q34 54 41 48M65 47Q72 53 79 46" strokeWidth="2.1"/>
      <path d="m29 49-2 2m49-3 3 2m-48-8q3-4 8-2m28 0q6-4 10 0" strokeWidth=".97"/>
      <path d="m18 48 8 6m55-1 9-6m-43 7q6-6 12 0" strokeWidth="1.6"/>
      {[36, 70].map(x => (
        <g key={x} transform={`translate(${x} ${x === 36 ? 56 : 55})`}>
          <circle r="11.3" stroke="#492835" strokeWidth="2.6" />
          <circle r="11.3" stroke="#edaa37" strokeWidth="1.27" />
          <path d="M-7 4q-3-4 0-7m1 3-1 2" stroke="white"/>
        </g>
      ))}
      <path d="M48 60q6-3 11 0c-2 8-10 7-11 0Z" fill="#ad4451"/>
      <path d="M53 65q-3 5-9 3m9-3q3 5 9 2m-34-6-19-4m21 7L5 66m29 2-19 5m64-13 24-5m-24 8 27 1m-30 2 21 6" strokeWidth=".88"/>
      <path d="m25 76 11-3 17 9 19-9 10 4 2 25H22Z" fill="#197879"/>
      <path d="M35 75q10-3 18 5l17-6-3 13-12-4-18 7Z" fill="#cd4243"/>
      <path d="m40 80 8 1-7 3m23-6-7 3 6 2M25 87l7-5m-7 8 7-4m40-5 9 6m-7-1 6 5" strokeWidth=".72"/>
      <circle cx="53" cy="82" r="3.5" fill="#fcc657"/>
    </g>
  );
}
