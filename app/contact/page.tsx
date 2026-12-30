import { CopyAddress } from "@/components/copy-address";
import { links, email } from "@/lib/links";

export const metadata = { title: "Say hi" };

export default function Contact() {
  return (
    <>
      <h1>Say hi</h1>
      <p>I’d love to hear about what you’re working on.</p>
      <div className="in-line address"><a href={links.mail}>{email}</a><CopyAddress /></div>
      <p><a href={links.meet}>Meet with me</a> for a 30-minute chat.</p>
      <h2>Elsewhere</h2>
      <ul className="plain">
        <li><a href={links.linkedIn}>LinkedIn</a></li>
        <li><a href={links.github}>GitHub</a></li>
        <li>{links.goodreads ? <a href={links.goodreads}>Goodreads</a> : <span className="quiet">Goodreads</span>}</li>
      </ul>
      <p><a href={links.cv}>CV</a></p>
    </>
  );
}
