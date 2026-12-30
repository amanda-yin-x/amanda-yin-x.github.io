import { Lake, Introduction } from "@/components/home";
import { SocialCards, Rabbit } from "@/components/ink";
import { artWallItems } from "@/lib/fun-stuff";

export default function Home() {
  const lake = artWallItems.find(item => item.id === "mountain-lake")!;
  return (
    <>
      <h1 className="sr-only">Amanda Yin</h1>
      <Lake src={lake.src} alt={lake.alt} />
      <Introduction />
      <SocialCards />
      <Rabbit />
    </>
  );
}
