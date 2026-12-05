import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { SECTIONS } from "@/content/sections";
import { SITE } from "@/lib/site";

export function Footer() {
  const col = (g: string) => SECTIONS.filter(s => s.group === g);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand-foot" aria-label="ডিয়ার বাঙালি — Dear Bangali"><Wordmark /></Link>
            <p style={{ marginTop: "1.2rem", letterSpacing: ".22em", fontSize: ".75rem", color: "var(--gold)" }}>DEAR BANGALI</p>
            <p>{SITE.tagline}</p>
            <p className="tagline-bn" lang="bn">{SITE.taglineBn}</p>
          </div>
          {[["roots", "Roots"], ["history", "History"], ["faith", "Faith & Tradition"], ["culture", "Culture"]].map(([g, label]) => (
            <nav key={g} aria-label={label}>
              <h2>{label}</h2>
              <ul>{col(g).map(s => <li key={s.key}><Link href={s.path}>{s.nav}</Link></li>)}
                {g === "culture" && <><li><Link href="/research-library/">Research Library</Link></li><li><Link href="/about/">About</Link></li></>}
              </ul>
            </nav>
          ))}
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} Dear Bangali · ডিয়ার বাঙালি. Editorial content is research in progress; every page shows its status.</span>
          <span><Link href="/about/#methodology">Methodology</Link> · <Link href="/about/#privacy">Privacy</Link> · <Link href="/about/#contact">Contact</Link> · <Link href="/sitemap-index.xml">Sitemap</Link></span>
        </div>
      </div>
    </footer>
  );
}
