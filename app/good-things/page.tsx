import endpoints from "@/guestbook/endpoints.json";
import { Guestbook } from "@/components/guestbook";
import { TeaParty } from "@/components/wonderland";
import { happiness } from "@/lib/links";

export const metadata = { title: happiness.label };

export default function Happiness() {
  const preview = process.env.NODE_ENV === "development" || process.env.LOCAL_REVIEW === "1";
  const url = process.env.GUESTBOOK_PUBLIC_URL ?? endpoints.direct;
  if (url && !url.startsWith("https://")) throw new Error("The public guestbook requires HTTPS.");
  return (
    <article>
      <h1>{happiness.label}</h1>
      <TeaParty />
      <p>{happiness.question}</p>
      <Guestbook
        local={preview}
        endpoint={preview ? "http://127.0.0.1:4318/notes" : url}
        backup={!preview && url === endpoints.direct ? endpoints.backup : undefined}
      />
    </article>
  );
}
