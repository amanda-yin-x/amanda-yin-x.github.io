"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";

type Picture = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  annotation?: { title: string; detail: string; caption: string };
};

export function Gallery({pictures, collection}: {pictures: Picture[]; collection: "art" | "me"}) {
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = pictures[index];
  const move = (delta: number) => setIndex(i => (i + delta + pictures.length) % pictures.length);

  return (
    <>
      <div id="all-works" className={"gallery " + collection}>
        {pictures.map(({id,src,alt,width,height,annotation}, i) => (
          <figure id={id} key={id}>
            <a href={src} id={id + "-description"} aria-haspopup="dialog"
              onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.current?.showModal) return;
                event.preventDefault();
                event.currentTarget.focus({preventScroll: true});
                setIndex(i);
                viewer.current.showModal();
              }}>
              <Image src={src} alt={alt} width={width} height={height} priority={i < 2}/>
            </a>
            {annotation && (
              <figcaption>
                <em>{annotation.title}</em>
                <span>{annotation.detail}</span>
                <span className="place">{annotation.caption}</span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      <dialog ref={viewer} className="viewer" aria-label={collection === "art" ? "Art and puzzles" : "Photographs"}
        onKeyDown={event => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}>
        <div className="viewer-tools">
          <button aria-label="Close" onClick={() => viewer.current?.close()}><X/></button>
          <span aria-live="polite" aria-atomic="true">{index + 1} / {pictures.length}<span className="sr-only"> · {current.alt}</span></span>
          <a href={current.src} aria-label="Open original image" title="Open original image"><Maximize2 size={20}/></a>
        </div>
        <div className="viewer-frame"
          onClick={event => { if (event.target === event.currentTarget) viewer.current?.close(); }}
          onTouchStart={event => {
            const touch = event.touches[0];
            start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchEnd={event => {
            if (!start.current) return;
            const dx = event.changedTouches[0].clientX - start.current.x;
            const dy = event.changedTouches[0].clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) move(dx < 0 ? 1 : -1);
          }}>
          <a href={current.src} aria-label="View original at full resolution" key={current.src}>
            <Image src={current.src} alt={current.alt} width={current.width} height={current.height} loading="eager"/>
          </a>
        </div>
        <div className="viewer-tools">
          <button onClick={() => move(-1)} aria-label="Previous image"><ArrowLeft/></button>
          {collection === "art" && <Link href={"/fun-stuff/" + current.id} onClick={() => viewer.current?.close()}>Piece details</Link>}
          <button onClick={() => move(1)} aria-label="Next image"><ArrowRight/></button>
        </div>
      </dialog>
    </>
  );
}
