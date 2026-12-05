import Link from "next/link";
import type { Metadata } from "next";
import { HeroArt } from "@/components/art/HeroArt";
import { LampArt, ManuscriptArt, MapArt, RiverArt, TerracottaArt } from "@/components/art/Motifs";
import { SearchBox } from "@/components/ui/SearchBox";
import { Status } from "@/components/ui/bits";
import { articlePath, getArticles, getGotras, getNames, getReferences, getSurnames, gotraPath, namePath, surnamePath } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import type { Article, SectionKey } from "@/lib/types";

export const metadata: Metadata = {
  ...pageMeta({ title: `${SITE.name} (${SITE.nameBn}) — Discover Everything That Makes You Bengali`, description: SITE.description, path: "/" }),
  title: { absolute: `${SITE.name} (${SITE.nameBn}) — Discover Everything That Makes You Bengali` },
};

const FEATURED_SURNAMES = ["mukhopadhyay", "bandyopadhyay", "chattopadhyay", "gangopadhyay", "bhattacharya", "chakraborty", "ghosh", "basu", "dutta", "mitra", "sen", "roy"];

function Head({ eyebrow, bn, title, children, link, linkLabel }: { eyebrow: string; bn: string; title: React.ReactNode; children?: React.ReactNode; link?: string; linkLabel?: string }) {
  return (
    <div className="band-head">
      <div>
        <p className="eyebrow">{eyebrow}<span className="bn" lang="bn">{bn}</span></p>
        <h2>{title}</h2>
        {children && <p className="lede">{children}</p>}
      </div>
      {link && <Link className="btn ghost small arrow" href={link}>{linkLabel}</Link>}
    </div>
  );
}

function IndexList({ items, start = 1 }: { items: Article[]; start?: number }) {
  return (
    <ol className="index-list">
      {items.map((a, i) => (
        <li key={a.section + a.slug}>
          <Link href={articlePath(a)}>
            <span className="num">{String(i + start).padStart(2, "0")}</span>
            <span><h3>{a.title}</h3>{a.titleBn && <span className="bn" lang="bn">{a.titleBn}</span>}</span>
            <span className="tag">{a.person?.born ? `${a.person.born.slice(0, 4)}–${a.person.died?.slice(0, 4) ?? ""}` : ""}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

const PERIOD_ORDER = ["ancient", "early-medieval", "sultanate", "mughal", "colonial", "modern"];

export default async function Home() {
  const [articles, surnames, names, gotras, refs] = await Promise.all([getArticles(), getSurnames(), getNames(), getGotras(), getReferences()]);
  const by = (k: SectionKey) => articles.filter(a => a.section === k);
  const featured = FEATURED_SURNAMES.map(s => surnames.find(x => x.slug === s)).filter(Boolean) as typeof surnames;
  const sampleNames = names.filter(n => n.meaning).filter((_, i) => i % Math.max(1, Math.floor(names.length / 8)) === 0).slice(0, 8);
  const history = [...by("history"), ...by("dynasties")].sort((a, b) => PERIOD_ORDER.indexOf(a.period ?? "modern") - PERIOD_ORDER.indexOf(b.period ?? "modern"));
  const latest = [...articles].sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title)).slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-art"><HeroArt /></div>
        <div className="wrap">
          <p className="eyebrow">{SITE.tagline}<span className="bn" lang="bn">{SITE.taglineBn}</span></p>
          <h1 id="hero-title">Discover Everything That Makes You <em>Bengali.</em></h1>
          <p className="lede">From your surname and ancestral roots to the extraordinary history, traditions, religion and culture of Bengal. Explore the heritage that connects generations.</p>
          <SearchBox placeholder="Search your surname, name, gotra, temple, tradition or historical subject." />
          <p className="search-examples">Try: <Link href="/search/?q=Mukherjee">Mukherjee</Link><Link href="/search/?q=%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%8B%E0%A6%AA%E0%A6%BE%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AF%E0%A6%BC" lang="bn">বন্দ্যোপাধ্যায়</Link><Link href="/search/?q=Shandilya">Shandilya</Link><Link href="/search/?q=Pala">Pala</Link><Link href="/search/?q=Kalighat">Kalighat</Link></p>
        </div>
        <span className="hero-credit">Illustration: artistic composition by the Dear Bangali studio — not a historical depiction.</span>
      </section>

      {/* 1. ROOTS */}
      <section className="band" aria-labelledby="h-roots">
        <div className="wrap split">
          <div>
            <p className="eyebrow">01 · Ancestry research<span className="bn" lang="bn">শিকড়ের সন্ধান</span></p>
            <h2 id="h-roots">Discover your Bengali roots</h2>
            <p className="lede">Enter your surname, its Bengali spelling, your ancestral district and village — and anything your family already knows. We assemble a research profile that keeps documented evidence, family tradition and open questions apart.</p>
            <p>We never infer a gotra, caste, religion or lineage from a surname. Where evidence does not exist, the profile says so: <em>not established</em>.</p>
            <div className="stat-row">
              <div className="stat"><strong>{surnames.length}</strong><span>Surnames</span></div>
              <div className="stat"><strong>{names.length}</strong><span>First names</span></div>
              <div className="stat"><strong>{articles.length}</strong><span>Articles</span></div>
              <div className="stat"><strong>{refs.length}</strong><span>Sources</span></div>
            </div>
            <Link className="btn arrow" href="/discover-your-roots/">Start a research profile</Link>
          </div>
          <figure style={{ margin: 0 }}>
            <div className="art-panel"><ManuscriptArt /></div>
            <figcaption className="art-caption">Palm-leaf and paper manuscripts preserved family and temple records across Bengal. Studio illustration.</figcaption>
          </figure>
        </div>
      </section>

      {/* 2. SURNAMES */}
      <section className="band cream" aria-labelledby="h-surnames">
        <div className="wrap">
          <Head eyebrow="02 · Surnames" bn="পদবির গল্প" title={<span id="h-surnames">The story behind your surname</span>} link="/surnames/" linkLabel={`All ${surnames.length} surnames`}>
            Bengali spellings, Roman variants and the anglicised forms that colonial records created — Mukhopadhyay and Mukherjee, Bandyopadhyay and Banerjee.
          </Head>
          <div className="entry-grid">
            {featured.map(s => (
              <Link key={s.slug} href={surnamePath(s)} className="entry">
                <span className="bn" lang="bn">{s.bn}</span><strong>{s.en}</strong>
                {s.variants.length > 0 && <p>Also: {s.variants.slice(0, 3).join(", ")}</p>}
                <span className="meta"><Status s={s.status} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. NAMES */}
      <section className="band" aria-labelledby="h-names">
        <div className="wrap split flip">
          <div>
            <p className="eyebrow">03 · First names<span className="bn" lang="bn">নামের অর্থ</span></p>
            <h2 id="h-names">What does your name mean?</h2>
            <p className="lede">Sanskrit, Bengali and Perso-Arabic names used across Bengal — with spelling in both scripts, meaning, origin and cultural association.</p>
            <Link className="btn ghost arrow" href="/names/">Explore {names.length} names</Link>
          </div>
          <ul className="index-list" style={{ listStyle: "none" }}>
            {sampleNames.map((n, i) => (
              <li key={n.slug}><Link href={namePath(n)}><span className="num">{String(i + 1).padStart(2, "0")}</span><span><h3>{n.en} <span className="bn" lang="bn" style={{ fontSize: "1.05rem" }}>{n.bn}</span></h3><span className="muted small">{n.meaning}</span></span><span className="tag">{n.gender}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. GOTRA */}
      <section className="band maroon" aria-labelledby="h-gotra">
        <div className="wrap">
          <Head eyebrow="04 · Gotra & lineage" bn="গোত্র ও বংশধারা" title={<span id="h-gotra">Discover gotra and lineage</span>} link="/gotra/" linkLabel="Gotra library">
            Gotra, pravara, kula and the kulapanjika genealogies — explained carefully, with traditional belief kept distinct from independently documented genealogy.
          </Head>
          <div className="feature-cols">
            {by("gotra").slice(0, 3).map(a => (
              <article key={a.slug} className="feature">
                {a.titleBn && <span className="bn" lang="bn">{a.titleBn}</span>}
                <h3><Link href={articlePath(a)}>{a.title}</Link></h3>
                <p>{a.answer}</p>
              </article>
            ))}
          </div>
          <div className="filters" style={{ marginTop: "2.5rem" }}>
            {gotras.map(g => <Link key={g.slug} className="chip" style={{ color: "var(--cream)", borderColor: "rgba(198,161,91,.4)" }} href={gotraPath(g)}>{g.en} <span lang="bn">· {g.bn}</span></Link>)}
          </div>
        </div>
      </section>

      {/* 5. HISTORY */}
      <section className="band manuscript" aria-labelledby="h-history">
        <div className="wrap">
          <Head eyebrow="05 · History" bn="বাংলার ইতিহাস" title={<span id="h-history">Journey through the history of Bengal</span>} link="/history/" linkLabel="History of Bengal">
            Ancient janapadas, the Pala and Sena kings, the Sultanate, Mughal and Nawabi Bengal, the Renaissance, partition and independence.
          </Head>
          <IndexList items={history.slice(0, 10)} />
        </div>
      </section>

      {/* 6. GODS */}
      <section className="band" aria-labelledby="h-gods">
        <div className="wrap">
          <Head eyebrow="06 · Faith" bn="দেবদেবী ও আধ্যাত্মিক ঐতিহ্য" title={<span id="h-gods">Gods, goddesses and spiritual traditions</span>} link="/gods-and-goddesses/" linkLabel="Gods & Goddesses">
            Shakta, Shaiva and Vaishnava devotion, Bengali Islam and Sufi heritage, Buddhism, Christianity and the folk deities of the villages.
          </Head>
          <div className="entry-grid">
            {[...by("deities").slice(0, 8), ...by("religion").slice(0, 4)].map(a => (
              <Link key={a.section + a.slug} href={articlePath(a)} className="entry">
                {a.titleBn && <span className="bn" lang="bn">{a.titleBn}</span>}<strong>{a.title}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TEMPLES */}
      <section className="band cream" aria-labelledby="h-temples">
        <div className="wrap split">
          <div>
            <p className="eyebrow">07 · Sacred places<span className="bn" lang="bn">মন্দির ও তীর্থ</span></p>
            <h2 id="h-temples">Temples and sacred places</h2>
            <p className="lede">Terracotta temples of Bishnupur, the Shakti Peethas, Vaishnava Mayapur, the Buddhist vihara at Paharpur and the mosque city of Bagerhat.</p>
            <ul className="claims">{by("temples").slice(0, 6).map(a => <li key={a.slug}><Link href={articlePath(a)}><strong>{a.title}</strong></Link>{a.geo?.district && <span className="muted small"> · {a.geo.district}</span>}</li>)}</ul>
            <Link className="btn ghost arrow" href="/temples/">Temple directory</Link>
          </div>
          <figure style={{ margin: 0 }}><div className="art-panel"><TerracottaArt /></div><figcaption className="art-caption">Pattern study after Bengal terracotta brickwork. Studio illustration.</figcaption></figure>
        </div>
      </section>

      {/* 8. FESTIVALS */}
      <section className="band terracotta" aria-labelledby="h-festivals">
        <div className="wrap" style={{ position: "relative" }}>
          <Head eyebrow="08 · Festivals & rituals" bn="বারো মাসে তেরো পার্বণ" title={<span id="h-festivals">Bengali festivals and rituals</span>} link="/festivals/" linkLabel="The ritual year" />
          <div className="feature-cols">
            {by("festivals").slice(0, 6).map(a => (
              <article key={a.slug} className="feature">
                {a.titleBn && <span className="bn" lang="bn">{a.titleBn}</span>}
                <h3><Link href={articlePath(a)}>{a.title}</Link></h3>
                <p>{a.answer.split(". ")[0]}.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. KINGDOMS */}
      <section className="band" aria-labelledby="h-kingdoms">
        <div className="wrap split flip">
          <div>
            <p className="eyebrow">09 · Kingdoms<span className="bn" lang="bn">রাজ্য ও রাজবংশ</span></p>
            <h2 id="h-kingdoms">Bengal&apos;s historical kingdoms</h2>
            <p className="lede">Shashanka of Gauda, the Buddhist Pala emperors, the Senas, the independent Sultans and the Baro-Bhuiyans.</p>
            <Link className="btn ghost arrow" href="/dynasties/">Kingdoms & dynasties</Link>
          </div>
          <IndexList items={by("dynasties").slice(0, 7)} />
        </div>
      </section>

      {/* 10. LITERATURE & PERSONALITIES */}
      <section className="band maroon" aria-labelledby="h-people">
        <div className="wrap">
          <Head eyebrow="10 · Literature & personalities" bn="সাহিত্য ও ব্যক্তিত্ব" title={<span id="h-people">Bengali literature and personalities</span>} link="/personalities/" linkLabel="All biographies">
            Poets, reformers, scientists, saints and leaders — and the thousand-year literary tradition from the Charyapada to the modern novel.
          </Head>
          <div className="split" style={{ alignItems: "start" }}>
            <IndexList items={by("personalities").slice(0, 8)} />
            <div>
              <h3>Literature</h3>
              <ul className="claims">{by("literature").map(a => <li key={a.slug}><Link href={articlePath(a)}>{a.title}</Link>{a.titleBn && <span className="bn" lang="bn" style={{ color: "rgba(237,224,201,.7)" }}> · {a.titleBn}</span>}</li>)}</ul>
              <Link className="btn gold small arrow" href="/literature/">Literature & poetry</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FOOD + 12. LANGUAGE */}
      <section className="band cream" aria-labelledby="h-food">
        <div className="wrap feature-cols" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div>
            <p className="eyebrow">11 · Food & cuisine<span className="bn" lang="bn">বাঙালির রান্নাঘর</span></p>
            <h2 id="h-food">Traditional food and cuisine</h2>
            <ul className="claims">{by("food").map(a => <li key={a.slug}><Link href={articlePath(a)}><strong>{a.title}</strong></Link><br /><span className="small muted">{a.answer.split(". ")[0]}.</span></li>)}</ul>
            <Link className="btn ghost small arrow" href="/food/">Food & cuisine</Link>
          </div>
          <div>
            <p className="eyebrow">12 · Language<span className="bn" lang="bn">আমার ভাষা</span></p>
            <h2>Our languages and dialects</h2>
            <ul className="claims">{by("language").map(a => <li key={a.slug}><Link href={articlePath(a)}><strong>{a.title}</strong></Link><br /><span className="small muted">{a.answer.split(". ")[0]}.</span></li>)}</ul>
            <Link className="btn ghost small arrow" href="/language/">Bengali language</Link>
          </div>
        </div>
      </section>

      {/* 13. MAP */}
      <section className="band" aria-labelledby="h-map">
        <div className="wrap split">
          <figure style={{ margin: 0 }}><div className="art-panel"><MapArt /></div><figcaption className="art-caption">Schematic illustration. The interactive map uses OpenStreetMap.</figcaption></figure>
          <div>
            <p className="eyebrow">13 · Map<span className="bn" lang="bn">মানচিত্রে বাংলা</span></p>
            <h2 id="h-map">Explore Bengal on the historical map</h2>
            <p className="lede">Temples, archaeological sites, ancient regions and birthplaces — filter by period, category and tradition. Every point shows whether its coordinates are verified or approximate.</p>
            <Link className="btn arrow" href="/map/">Open the map</Link>
          </div>
        </div>
      </section>

      {/* 14. LATEST RESEARCH */}
      <section className="band manuscript" aria-labelledby="h-latest">
        <div className="wrap">
          <Head eyebrow="14 · Research desk" bn="সাম্প্রতিক গবেষণা" title={<span id="h-latest">Latest research and editorial updates</span>} link="/research-library/" linkLabel="Research library">
            Every page carries its research status. Drafts are fact-checked against the sources listed before they are marked verified.
          </Head>
          <div className="entry-grid">
            {latest.map(a => (
              <Link key={a.section + a.slug} href={articlePath(a)} className="entry">
                <strong>{a.title}</strong><p>{a.answer.slice(0, 120)}…</p>
                <span className="meta"><Status s={a.status} /><span className="tag">Updated {a.updated}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band maroon" aria-labelledby="h-archive">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Family archives<span className="bn" lang="bn">পারিবারিক সংগ্রহশালা</span></p>
            <h2 id="h-archive">Preserve your family&apos;s story</h2>
            <p className="lede">Record your family tree, photographs, documents and oral histories in a private archive. Nothing is public unless you explicitly choose to publish it.</p>
            <Link className="btn gold arrow" href="/family-archives/">Family archives</Link>
          </div>
          <figure style={{ margin: 0 }}><div className="art-panel"><LampArt /></div></figure>
        </div>
      </section>
      <span hidden><RiverArt /></span>
    </>
  );
}
