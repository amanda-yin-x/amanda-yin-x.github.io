// Small repeatable pen marks. The scene paths determine where ink collects.
export function PenPatterns() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <pattern id="pen-shade" patternUnits="userSpaceOnUse" width="13" height="23" patternTransform="rotate(31)">
          <path stroke="#271829" fill="none" strokeWidth=".64" strokeOpacity=".72"
            d="M1 0q-.7 10 0 23M3.3 0l.5 11-.5 12M6 0q.7 16 0 23M8.4 0l-.3 8 .3 15M11.5 0q-.6 15 0 23"/>
          <path stroke="#271829" strokeWidth=".32" d="m2 5-.5 11m5.3-4 .2 8m3-17-.4 6"/>
        </pattern>
        <pattern id="pen-cross" patternUnits="userSpaceOnUse" width="17" height="17">
          <path fill="#301d33" fillOpacity=".12" d="M0 0h17v17H0z"/>
          <path d="M0 0h17v17H0z" fill="url(#pen-shade)"/>
          <path d="m-4 3 12 16M-1 0l12 17M3 0l12 17M7 0l12 17M11 0l8 11M15 0l4 6M-1 11l4 6m-4-11 8 11"
            fill="none" stroke="#281a2c" strokeWidth=".53" strokeOpacity=".65"/>
        </pattern>
        <pattern id="coat-check" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(24)">
          <path d="M0 0h7v7H0Z" fill="#da4335"/>
          <path d="M2 0q-.3 3 0 7M0 5q4-.3 7 0" stroke="#481e2c" strokeWidth=".85" fill="none"/>
          <path d="M0 3.6h7M3.6 0v7" stroke="#ffd379" strokeWidth=".62"/>
        </pattern>
        <pattern id="dry-brush" patternUnits="userSpaceOnUse" width="49" height="37">
          <path fill="none" stroke="#fff4ce" strokeOpacity=".47" strokeWidth=".85" strokeLinecap="round"
            d="m3 7 3-.2m3 0 1-.3m8-4 .6.1M12 26l9-.8m1 .1h1m11-8 4-.4m-1 1.9 1-.2m-7 13 1.2.1M44 5l3-.2M29 9h.1"/>
          <path fill="#622047" fillOpacity=".25" d="M8 20q1-2 2 .2l-2 .5Zm22-7 .8-1.5 1 1ZM21 34l5-1-3 1.2ZM42 29l1-1 .4 1.5Z"/>
        </pattern>
      </defs>
    </svg>
  );
}

// A miniature garden rose and a sprig, both drawn about (0, 0).
export function Rose({ x, y, scale = 1, angle = 0 }: { x: number; y: number; scale?: number; angle?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`} stroke="#38202a" strokeWidth=".85" fill="none">
      <path d="M-5 4q-8 0-9-6 6-1 10 4M3 5q3-9 10-8-1 7-10 8Z" fill="#478657"/>
      <path d="M-5 4l-6-4M3 5l7-6" strokeWidth=".6"/>
      <path d="M-7 1Q-9-6-4-5q4-6 8-1 6 0 4 6 2 6-5 6-4 4-8 0-4-1-2-5Z" fill="#e83d54"/>
      <path d="M-6-2C-3 7 8 1 4-4c2 6-8 3-5 0l4-1q-7-1-8 4" fill="#ff9a74"/>
      <path d="M-5 1q5 7 12-1-2 7-8 6m-4-2q2 1 3 0m2-6 2-1" fill="#ae213c"/>
      <path d="m-4-4 2-1m-3 5 2 2m3 0 2-.6" stroke="#ffe2ae"/>
    </g>
  );
}

export function Sprig({ transform }: { transform: string }) {
  return (
    <g transform={transform} stroke="#283833" strokeWidth=".9" fill="#548755">
      <path d="M0 0q-2-15 6-31" fill="none"/>
      <path d="M0-4q-9-2-10-11 8 2 10 11Zm1-7q2-9 13-10-4 9-13 10ZM2-18q-8-6-6-13 6 5 6 13Z"/>
      <path d="M4-24q1-10 8-11l-1 6-7 5ZM2-5q6-7 13-4-4 5-13 4Z" fill="#93af51"/>
      <path d="m-6-5 2-1M0-5l-7-7m9 0 9-7m-9 1-5-9M5-7l6-1" strokeWidth=".6" fill="none"/>
    </g>
  );
}
