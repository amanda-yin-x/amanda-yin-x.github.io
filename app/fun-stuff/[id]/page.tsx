import Link from "next/link";
import { notFound } from "next/navigation";
import { artWallItems } from "@/lib/fun-stuff";
import { Light } from "@/components/light";
import { Picture, Quotes } from "@/components/picture";

type Props = { params: { id: string } };
export const generateStaticParams = () => artWallItems.map(({ id }) => ({ id }));
export const generateMetadata = ({params}: Props) => ({title: artWallItems.find(item => item.id === params.id)?.title});

export default function Artwork({ params }: Props) {
  const index = artWallItems.findIndex(item => item.id === params.id);
  if (index < 0) notFound();
  const work = artWallItems[index];
  const next = artWallItems[(index + 1) % artWallItems.length];
  return (
    <article>
      <div className="return"><Link href={"/fun-stuff#" + work.id}>Art &amp; puzzles</Link> / {work.medium}</div>
      <h1>{work.title}</h1>
      <Picture work={work} key={work.id} />
      <Light piece={"art:" + work.id} key={"light:" + work.id} />
      {work.id === "alice-puzzle" && <Quotes />}
      <div className="next"><Link href="/fun-stuff#all-works">All works</Link><Link href={"/fun-stuff/" + next.id}>Next piece</Link></div>
    </article>
  );
}
