"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Wordmark } from "@/components/brand/Wordmark";
import { SECTIONS, GROUP_LABEL } from "@/content/sections";
import type { Section } from "@/lib/types";

const GROUPS: Section["group"][] = ["roots", "history", "faith", "culture", "research"];
const GROUP_INTRO: Record<Section["group"], string> = {
  roots: "Surnames, names, gotra traditions and the tools to research and preserve your own family's story.",
  history: "Ancient regions, dynasties, the colonial era, partition and the people who made Bengal.",
  faith: "The religious traditions, deities, temples, festivals and folklore of Bengal.",
  culture: "Language, literature, music, food, crafts and architecture.",
  research: "Sources, methodology and the standards behind every page.",
};

export function Header() {
  const [open, setOpen] = useState<Section["group"] | null>(null);
  const [mobile, setMobile] = useState(false);
  const [lang, setLang] = useState<"en" | "bn">("en");
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);
  useEffect(() => { setLang((document.documentElement.dataset.ui as "en" | "bn") || "en"); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", onKey); document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);

  const switchLang = () => {
    const next = lang === "en" ? "bn" : "en";
    setLang(next); document.documentElement.dataset.ui = next;
    try { localStorage.setItem("ui_lang", next); } catch {}
  };

  return (
    <header ref={ref} className={`site-header${mobile ? " open" : ""}`}>
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="ডিয়ার বাঙালি — Dear Bangali, home"><Wordmark /></Link>
        <nav className="primary-nav" aria-label="Main">
          <ul>
            {GROUPS.map(g => (
              <li key={g}>
                <button className="nav-trigger" aria-expanded={open === g} aria-controls={`mega-${g}`} onClick={() => setOpen(open === g ? null : g)}>
                  <span className="l-en">{GROUP_LABEL[g].en}</span><span className="l-bn" lang="bn">{GROUP_LABEL[g].bn}</span>
                </button>
                <div className="mega" id={`mega-${g}`} hidden={open !== g}>
                  <div className="wrap">
                    <div className="mega-intro">
                      <h2><span className="l-en">{GROUP_LABEL[g].en}</span><span className="l-bn" lang="bn">{GROUP_LABEL[g].bn}</span></h2>
                      <p>{GROUP_INTRO[g]}</p>
                    </div>
                    <ul>
                      {SECTIONS.filter(s => s.group === g).map(s => (
                        <li key={s.key}><Link href={s.path}>{s.title}<span className="bn" lang="bn">{s.titleBn}</span></Link></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-tools">
          <Link href="/search/" className="icon-btn" aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
          </Link>
          <button className="icon-btn lang-switch" onClick={switchLang} aria-label={lang === "en" ? "Show interface labels in Bengali" : "Show interface labels in English"}>
            {lang === "en" ? <span lang="bn" className="bn-sans">বাংলা</span> : <span>English</span>}
          </button>
          <button className="icon-btn menu-toggle" aria-expanded={mobile} aria-label="Menu" onClick={() => setMobile(m => !m)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{mobile ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </div>
    </header>
  );
}
