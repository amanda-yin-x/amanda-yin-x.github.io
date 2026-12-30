"use client";

import { useEffect, useState } from "react";

// The blue shop, the tiled roof and the tree are from the lower-left desk study.
export function Light({ piece }: { piece: string }) {
  const key = "ayin:light:" + piece;
  const [on, setOn] = useState(false);
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    try { setOn(localStorage.getItem(key) === "on"); }
    catch { setSaved(false); }
  }, [key]);

  function toggle() {
    setOn(!on);
    try {
      if (on) localStorage.removeItem(key);
      else localStorage.setItem(key, "on");
      setSaved(true);
    } catch { setSaved(false); }
  }
  return (
    <div className="light">
      <button aria-pressed={on} onClick={toggle} title={on ? "Turn off this light" : "Light this window"}>
        <svg viewBox="0 0 64 68" fill="none" stroke="#352334" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
          <path d="m2 62 16-6 21 2 16 3 6 3-27 2-21-3Z" fill="url(#pen-shade)" stroke="none"/>
          <path d="m41 11 1-10 7 1-1 10Z" fill="#c96532"/>
          <path d="m42 4 6 .4m-6 2 3 .6" strokeWidth=".74"/>
          <path d="m16 59 5-47 32 1-1 46Z" fill="#326999" stroke="#38465a"/>
          <path d="m18 14 5-10 29 1 3 10ZM15 31l41 1-4 3-36-1Z" fill="#37425c" stroke="#363939"/>
          <path d="m21 9 32 1M29 5l-2 4m11-4-1 4m10-4v4m-15 1-1 4m12-4v4" stroke="#313b4b"/>
          <path d="m20 15 32 1-20 3-8 7-6 29-2 2Zm2 20 28 .5-18 3-11 4Z" fill="url(#pen-cross)" stroke="none"/>
          <path d="m21 31 36 .6-4 2-34 .4ZM17 54l14 .5-.5 3H16Z" fill="#e9ac49"/>
          <path d="M19 14h30m-25-4 23 .2M23 20l6-2m-6 7 4-2m16 2 5-1m-5 4h2" stroke="#b3dbd8" strokeWidth=".67"/>
          <g stroke="#3d3836" fill={on ? "#ffbd18" : "#fff6d8"}>
            <path d="M32 17h10l-1 12H31Zm-10 20h13l-1 14-14 1Zm16 0h11v18H37Z"/>
            <path d="m37 18-1 10m-4-6h9M21 44h14m-10-7-1 14m6-14-1 14m9-9h11m-6-5v5M30 29h13"/>
          </g>
          <path d="m31 29 13-.6m-23 22 13 .4m8-7h5v7h-5Z" strokeWidth=".92"/>
          <path d="m23 36 12 1 2 4-17-1Z" fill="#dd4e39"/>
          <path d="m24 37-1 3m5-3-1 3m5-3-.3 3" stroke="#fff1c3" strokeWidth="1.6"/>
          {on && <path d="m30 18-4-3m20 4 5-2m-2 9 5 2m-36 15-5-1m38 5 6-1m-5 5 3 2" stroke="#edac20" strokeWidth="1.55"/>}
          <path d="m35 55 15 1 3 8-22-1Zm-1 3 17 1m-18 2 19 .5" fill="#b7a791" stroke="#574f4a"/>
          <path d="M7 59q6-14 5-35m0 18L5 32m7 2 8-12" strokeWidth="2" stroke="#876643"/>
          <path d="M9 32C-2 32-1 16 7 16q2-11 11-8 14 2 4 13 2 10-13 11Z" stroke="#915330" fill="#f1a328" fillOpacity=".8"/>
          <path d="M6 18q-4-7 3-9 3-6 8-2 6-2 6 5l2 3-4 4-6-2-3 4Z" fill="#f6b521" stroke="#9f6322" strokeWidth=".72"/>
          <path d="M4 19q7 14 19 0-1 12-9 12l-4 2Z" fill="url(#pen-shade)" stroke="none"/>
          <path d="m3 23 3-1 3 4 3-2 3 2 4-4m-10-9 4 2 4-3m0 8 4-3" strokeWidth=".78" stroke="#ae502a"/>
          <path d="M14 61q-3-6 3-6 2-9 6-3 5-7 7 1l3 7Zm37 0q-4-11 4-10 5 2 4 11Z" fill="#728d39"/>
          <path d="m21 56 1-2 2 2m29 0 3-1" stroke="#ebca58"/>
          <path d="M5 20q9 6 12-7M7 29l10-6M4 60h22m28 1 7-1" stroke="#956c36"/>
        </svg>
        <span>Leave a light on</span>
      </button>
      {!saved && <small>Storage is unavailable. This light will reset on reload.</small>}
    </div>
  );
}
