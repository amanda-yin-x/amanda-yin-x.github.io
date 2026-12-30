import Link from "next/link";
import { writing } from "@/lib/writing";

export const metadata = { title: "Writing" };

export default function Writing() {
  return <>
    <h1>Writing</h1>
    <ul className="plain archive">
      {writing.map(entry => <li key={entry.slug}>
        <Link lang={entry.language} href={"/writing/" + entry.slug}>{entry.title}</Link>
        <small>{entry.kind} · {entry.date}</small>
      </li>)}
    </ul>
  </>;
}
