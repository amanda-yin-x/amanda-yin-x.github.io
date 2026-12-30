import Link from "next/link";
import { Chronology } from "@/components/chronology";
import { links } from "@/lib/links";

export const metadata = { title: "Past" };
export default function Past() {
  return <>
    <h1>Past</h1>
    <p className="in-line directory">
      <Link href="/skills">Mythology</Link>
      <a href={links.cv}>CV</a>
      <Link href="/entrepreneurship">What I’m building</Link>
    </p>
    <Chronology />
  </>;
}
