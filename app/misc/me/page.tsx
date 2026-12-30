import Link from "next/link";
import { Gallery } from "@/components/gallery";
import { photoMoments } from "@/lib/photographs";

export const metadata = { title: "Me" };

export default function Me() {
  const pictures = photoMoments.map(({ slug, width, height, src, alt, title, detail, caption }) => ({
    id: slug, width, height, src, alt, annotation: { title, detail, caption }
  }));
  return (
    <>
      <div className="return"><Link href="/misc">Misc</Link></div>
      <h1>Me</h1>
      <p>I love traveling. Getting to know another culture always makes me look twice at something I’ve taken for granted back home.</p>
      <Gallery collection="me" pictures={pictures} />
    </>
  );
}
