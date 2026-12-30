import type { Metadata } from "next";
import { Index } from "@/components/index";
import { PenPatterns } from "@/components/pen";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Amanda Yin", template: "%s · Amanda Yin" },
  description: "I build things and poke assumptions. I work on technical AI safety.",
  metadataBase: new URL("https://amandayin.fyi"),
  // Next resolves "./" against the current route, including generated detail pages.
  alternates: { canonical: "./" },
  openGraph: { url: "./", siteName: "Amanda Yin", type: "website" },
};

// Run before the first paint. Without storage or JS, the system media query still works.
const appearance = `try{const mode=localStorage.getItem('ayin:theme');if(mode==='light'||mode==='dark'||mode==='pink')document.documentElement.dataset.theme=mode}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: appearance }} />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/lora-latin-wght-normal.woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <PenPatterns />
        <div className="sheet">
          <Index />
          <main id="main" tabIndex={-1}>{children}</main>
        </div>
      </body>
    </html>
  );
}
