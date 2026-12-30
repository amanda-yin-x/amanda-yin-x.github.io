import Link from "next/link";

export const metadata = {
  title: "Mythology",
  description: "A few things I believe about starting, building and changing my mind.",
};

export default function Mythology() {
  return (
    <article>
      <div className="return"><Link href="/experience">Past</Link></div>
      <h1>Mythology</h1>
      <p>I believe anyone can learn to do what they set their mind to. You just have to be willing to be a beginner for a while.</p>
      <p>I do my best thinking when I’m making something. Ten minutes with a rough first version can poke a hole in an idea I’ve been keen on all afternoon.</p>
      <p>So I start before I feel ready. I build a little, ask what I got wrong, and try again. I’d rather be on my third attempt than still planning the perfect first one.</p>
    </article>
  );
}
