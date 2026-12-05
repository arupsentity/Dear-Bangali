import Link from "next/link";
import type { Article } from "@/lib/types";
import { sectionByKey } from "@/content/sections";
import { articlePath, getArticles } from "@/lib/content";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";
import { Crumbs, JsonLd, References, Status, StatusNote } from "@/components/ui/bits";

function linkLabel(path: string, all: Article[]) {
  const a = all.find(x => articlePath(x) === path);
  return a ? a.title : path.replace(/\/$/, "").split("/").pop()!.replace(/-/g, " ").replace(/^\w/, c => c.toUpperCase());
}

export async function ArticleView({ a }: { a: Article }) {
  const sec = sectionByKey(a.section);
  const path = articlePath(a);
  const all = await getArticles();
  const crumbs = [{ name: "Home", path: "/" }, { name: sec.title, path: sec.path }, { name: a.title, path }];
  const related = (a.related ?? []).filter(p => all.some(x => articlePath(x) === p) || /^\/(surnames|names|gotra)\//.test(p));
  const siblings = all.filter(x => x.section === a.section && x.slug !== a.slug).slice(0, 6);
  const researching = a.status === "researching";

  return (
    <article>
      <header className="page-head">
        <div className="wrap">
          <Crumbs items={crumbs} />
          <p className="eyebrow">{sec.title}<span className="bn" lang="bn">{sec.titleBn}</span></p>
          <h1>{a.title}</h1>
          {a.titleBn && <p className="title-bn" lang="bn">{a.titleBn}</p>}
          <div className="byline">
            <Status s={a.status} />
            <span>By the Dear Bangali editorial desk</span>
            <span>Last updated <time dateTime={a.updated}>{a.updated}</time></span>
          </div>
        </div>
      </header>
      <div className="wrap article-layout">
        <div className="prose">
          <StatusNote s={a.status} />
          <div className="answer"><span className="answer-label">In brief</span><p>{a.answer}</p></div>
          {researching && (
            <div className="placeholder">
              <h3>This article is being researched</h3>
              <p>Our editors are gathering primary and secondary sources before publishing a full account. It is listed in the research queue.</p>
            </div>
          )}
          {a.body.map((s, i) => (
            <section key={i}>
              <h2 id={`s${i + 1}`}>{s.heading}</h2>
              {s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
          {a.timeline?.length ? (
            <section><h2 id="timeline">Timeline</h2>
              <ol className="timeline">{a.timeline.map((t, i) => <li key={i}><span className="date">{t.date}</span><span>{t.label}</span></li>)}</ol>
            </section>
          ) : null}
          {a.faq?.length ? (
            <section className="faq"><h2 id="faq">Frequently asked questions</h2>
              {a.faq.map((f, i) => <details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </section>
          ) : null}
          <section><h2 id="references">References</h2>
            <References ids={a.refs} />
            <p className="small muted">General bibliography for this subject. Page-level citations are added during fact-checking. Spotted an error? <Link href={`/contribute/?page=${encodeURIComponent(path)}`} rel="nofollow">Suggest a correction</Link>.</p>
          </section>
        </div>
        <aside>
          {a.facts?.length ? (
            <div className="aside-box"><h2>At a glance</h2>
              <dl>{a.facts.map((f, i) => <div key={i} style={{ display: "contents" }}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
            </div>
          ) : null}
          {a.person && (
            <div className="aside-box"><h2>Life</h2><dl>
              {a.person.born && <><dt>Born</dt><dd>{a.person.born}{a.person.birthplace ? `, ${a.person.birthplace}` : ""}</dd></>}
              {a.person.died && <><dt>Died</dt><dd>{a.person.died}</dd></>}
              {a.person.occupation?.length ? <><dt>Known as</dt><dd>{a.person.occupation.join(", ")}</dd></> : null}
            </dl>{a.person.datesNote && <p className="small muted" style={{ marginTop: ".8rem" }}>{a.person.datesNote}</p>}</div>
          )}
          {a.geo && (
            <div className="aside-box"><h2>Location</h2>
              <dl>{a.geo.district && <><dt>District</dt><dd>{a.geo.district}{a.geo.country ? `, ${a.geo.country === "BD" ? "Bangladesh" : "India"}` : ""}</dd></>}
                <dt>Coordinates</dt><dd>{a.geo.lat.toFixed(4)}, {a.geo.lng.toFixed(4)}</dd></dl>
              <p className="small muted" style={{ marginTop: ".6rem" }}>{a.geo.approximate ? "Approximate — pending verification." : "Verified."} <Link href={`/map/?focus=${a.section}/${a.slug}`}>View on map</Link></p>
            </div>
          )}
          {related.length > 0 && <div className="aside-box"><h2>Related</h2><ul>{related.map(p => <li key={p}><Link href={p}>{linkLabel(p, all)}</Link></li>)}</ul></div>}
          {siblings.length > 0 && <div className="aside-box"><h2>More in {sec.nav}</h2><ul>{siblings.map(s => <li key={s.slug}><Link href={articlePath(s)}>{s.title}</Link></li>)}</ul></div>}
        </aside>
      </div>
      <JsonLd data={articleSchema(a, path)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </article>
  );
}
