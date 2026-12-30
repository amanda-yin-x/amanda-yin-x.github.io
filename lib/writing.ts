import { links } from "./links";

export type Entry = {
  slug: string;
  title: string;
  language: "en" | "zh" | "zh-Hans" | "zh-Hant";
  kind: "Essay" | "Research note" | "Review" | "Personal" | "Conversation";
  date: string;
  paragraphs: string[];
  link?: { href: string; label: string };
};

// Slugs stay fixed even if the title changes. Only add work ready for publication.
export const writing: Entry[] = [
  {
    slug: "unscripted",
    title: "Unscripted",
    language: "en",
    kind: "Conversation",
    date: "October 30, 2025",
    paragraphs: [],
    link: { href: links.unscripted, label: "Original post on Notion" }
  },
];
