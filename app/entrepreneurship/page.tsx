import Link from "next/link";
import { links } from "@/lib/links";

export const metadata = { title: "What I’m building" };

export default function Projects() {
  return <>
    <div className="return"><Link href="/experience">Past</Link></div>
    <h1>What I’m building</h1>
    <h2>Niki</h2>
    <p>I think emotional violence is more common than we realize. It’s easy to miss a pattern when you’re living through it one conversation at a time.</p>
    <p>I’m building Niki so you can keep track of what happened and how it felt, in your own words. Once you’ve had a little distance from the moment, you can look back, notice what keeps happening, and make sense of your relationship for yourself.</p>
    <details>
      <summary>Build Niki with me</summary>
      <p>I’m looking for a co-founder with a technical background and experience in cognitive science or psychology.</p>
      <p><a href={links.mail + "?subject=Niki%20co-founder%20conversation"}>Email me</a></p>
    </details>
  </>;
}
