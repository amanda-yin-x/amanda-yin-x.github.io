import { Unscripted } from "@/components/unscripted";
import Link from "next/link";
import { notFound } from "next/navigation";
import { writing } from "@/lib/writing";
import { Light } from "@/components/light";

type Props = { params: { slug: string } };
export const generateStaticParams = () => writing.map(({slug}) => ({slug}));
export const generateMetadata = ({params}: Props) => ({title: writing.find(item => item.slug === params.slug)?.title});

export default function Post({ params }: Props) {
  const index = writing.findIndex(item => item.slug === params.slug);
  if (index < 0) notFound();
  const {title, paragraphs, language, date, link, kind, slug} = writing[index];
  const next = writing.length > 1 ? writing[(index + 1) % writing.length] : null;
  return (
    <article>
      <div className="return"><Link href="/writing">Writing</Link> / {kind}</div>
      <h1 lang={language}>{title}</h1>
      <p className="quiet">{date}</p>
      <div className="prose" lang={language}>
        {slug === "unscripted" && <Unscripted />}
        {paragraphs.map((p,i) => <p key={i}>{p}</p>)}
        {link && <p><Link href={link.href}>{link.label}</Link></p>}
      </div>
      <Light piece={"writing:" + slug} key={slug}/>
      <div className="next">
        <Link href="/writing">All writing</Link>
        {next && <Link href={"/writing/" + next.slug}>Next piece</Link>}
      </div>
    </article>
  );
}
