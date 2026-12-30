"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { sections } from "@/lib/links";

function Blossom() {
  return (
    <svg width="21" height="21" viewBox="0 0 28 28" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
      {[0, 72, 144, 216, 288].map(angle => (
        <path key={angle} transform={`rotate(${angle} 14 14)`} fill="#fa879e"
          d="M14 14C8 11 7 4 11 2l3 2 2-2c5 1 4 10-2 12Z"/>
      ))}
      <path d="m14 13-1-5m2 5 5-2m-6 3-6-2m6 2 3 5m-3-5-3 5" strokeWidth=".9"/>
      <circle cx="14" cy="14" r="2.7" fill="#ffcc4d"/>
    </svg>
  );
}

const themes = [
  { name: "light", label: "Light", icon: <Sun size={18} aria-hidden fill="#ffc144" /> },
  { name: "dark", label: "Dark", icon: <Moon size={16} aria-hidden fill="#ac93de" /> },
  { name: "pink", label: "Pink", icon: <Blossom /> },
] as const;
type Theme = typeof themes[number]["name"];

function ThemePicker() {
  const [selected, setSelected] = useState<Theme>("light");

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      const choice = themes.find(theme => theme.name === document.documentElement.dataset.theme);
      setSelected(choice?.name ?? (system.matches ? "dark" : "light"));
    }
    sync();
    system.addEventListener("change", sync);
    return () => system.removeEventListener("change", sync);
  }, []);

  function select(name: Theme) {
    document.documentElement.dataset.theme = name;
    setSelected(name);
    try { localStorage.setItem("ayin:theme", name); } catch { /* The current page still changes. */ }
  }

  const index = themes.findIndex(theme => theme.name === selected);
  const current = themes[index];
  const next = themes[(index + 1) % themes.length];
  const label = `${current.label} mode. Switch to ${next.name} mode`;

  return (
    <button type="button" className="theme" data-mode={selected} title={label}
      aria-label={label} onClick={() => select(next.name)}>
      {current.icon}
    </button>
  );
}

export function Index() {
  const path = usePathname();
  return (
    <header className="index">
      <Link className="name" href="/" aria-label="Amanda Yin, home">
        <span>Amanda</span> <span>Yin</span>
      </Link>
      <div className="byname">
        <span lang="zh">亦心</span>
        <ThemePicker />
      </div>
      <nav aria-label="Index">
        {sections.map(({ href, label }) => {
          const parent = (href === "/experience" && ["/skills", "/entrepreneurship"].includes(path)) ||
            (href === "/misc" && path.startsWith("/fun-stuff"));
          return <Link key={href} href={href} aria-current={path === href ? "page" : parent || path.startsWith(href + "/") ? "location" : undefined}>{label}</Link>;
        })}
      </nav>
    </header>
  );
}
