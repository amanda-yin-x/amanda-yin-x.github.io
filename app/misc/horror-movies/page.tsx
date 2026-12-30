import Link from "next/link";
import { MidnightCinema } from "@/components/wonderland";

export const metadata = {
  title: "Horror movies",
  description: "A little screening room for my horror movie essays. Under construction.",
};

export default function HorrorMovies() {
  return (
    <article>
      <div className="return"><Link href="/misc">Misc</Link></div>
      <h1>Horror movies</h1>
      <MidnightCinema />
      <p className="screening-note"><em>Under construction</em></p>
      <p>I’m saving this little room for the scenes I’m still thinking about long after the credits roll.</p>
    </article>
  );
}
