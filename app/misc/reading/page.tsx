import Link from "next/link";
import { ReadingNook } from "@/components/reading-nook";

export const metadata = {
  title: "Reading",
  description: "A little reading nook for books and the lines I keep coming back to.",
};

export default function Reading() {
  return (
    <article>
      <div className="return"><Link href="/misc">Misc</Link></div>
      <h1>Reading</h1>
      <ReadingNook />
      <p className="screening-note"><em>Under construction</em></p>
      <p>I’m saving this spot for the books I finish, the ones I don’t, and the lines I keep coming back to.</p>
    </article>
  );
}
