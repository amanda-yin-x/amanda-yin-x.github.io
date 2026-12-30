import Link from "next/link";
import { Gallery } from "@/components/gallery";
import { artWallItems } from "@/lib/fun-stuff";

export const metadata = { title: "Art & puzzles" };

export default function Art() {
  const pictures = artWallItems.map(({ id, src, alt }) => ({
    id, src, alt,
    width: id === "lobster-puzzle" ? 1400 : 1050,
    height: id === "lobster-puzzle" ? 1050 : 1400,
  }));
  return (
    <>
      <div className="return"><Link href="/misc">Misc</Link></div>
      <h1 id="art-wall-title">Art &amp; puzzles</h1>
      <Gallery pictures={pictures} collection="art" />
    </>
  );
}
