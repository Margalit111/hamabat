import Link from "next/link";
import { getContact } from "@/lib/content";
import { formatDateHe } from "@/lib/dates";
import { telHref, waHref } from "@/lib/format";
import { LOGO_WIDTHS, POSTER_WIDTHS, webpSet } from "@/lib/images";
import type { Course, ImageRef } from "@/lib/types";
import { Arrow, FeatureGlyph } from "./icons";

const GROUP_BACK = {
  professionals: { href: "/professionals/", label: "חזרה להכשרות" },
  workshops: { href: "/workshops/", label: "חזרה לסדנאות" },
} as const;

const SOON = "יעודכן בקרוב";

/** **text** inside a content string is shown in bold. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

function Figure({ img, className }: { img: ImageRef; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={`/${img.image}`} alt={img.alt ?? ""} width={img.width} height={img.height} loading="lazy" decoding="async" />
  );
}
const vars = (o: Record<string, string>) => o as React.CSSProperties;

function Poster({ ad }: { ad: NonNullable<NonNullable<Course["page"]>["ad"]> }) {
  const img = webpSet(ad.image, POSTER_WIDTHS);
  return (
    <>
      <a className="adlink" href={`/${ad.image}`} target="_blank" rel="noopener" aria-label="הגדלת התמונה">
        {/* The poster is the main content above the fold: load it right away (it is the LCP element)
            and reserve its exact box up front (aspect ratio) so nothing jumps when it arrives. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="adimg"
          src={img.src}
          srcSet={img.srcSet}
          sizes="(max-width: 1000px) 92vw, 640px"
          alt={ad.alt ?? ""}
          width={ad.width}
          height={ad.height}
          style={ad.width && ad.height ? vars({ "--ar": `${ad.width} / ${ad.height}` }) : undefined}
          fetchPriority="high"
          decoding="async"
        />
      </a>
      <small className="adcap">לחצי על התמונה להגדלה</small>
    </>
  );
}

export default function CourseView({ course: c }: { course: Course }) {
  const p = c.page!;
  const ct = getContact();
  const back = GROUP_BACK[c.group];
  const d = p.details ?? {};
  const hasAd = !!p.ad?.image;
  const hasBlocks = !!p.blocks && p.blocks.length > 0;
  // With an intro section, the 'course details' button sits right under it instead of in the hero
  const detailsUnderIntro = hasBlocks && !!p.intro;
  // optional line under the "details & registration" heading (shown only when the content has one)
  const detailsLead = p.detailsLead;
  // pages with more content below the top screen get a gentle 'scroll' cue
  const cueHref = p.intro ? "#course-intro" : hasBlocks ? "#course-info" : null;

  return (
    <main id="v-course">
      <section className={`c-hero${cueHref ? " peek" : ""}`}>
        <div className="bgfx">
          <div className="blob a" />
          <div className="blob b" />
        </div>
        <div className="page">
          <div className={`wrap c-grid${hasAd ? " has-ad" : ""}`}>
            <div className="c-text">
              <div className="c-head">
                <Link className="crumb" href={back.href}>
                  <Arrow /> {back.label}
                </Link>
                {p.brand &&
                  (p.brand.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className="brandimg"
                      src={webpSet(p.brand.logo, LOGO_WIDTHS).src}
                      srcSet={webpSet(p.brand.logo, LOGO_WIDTHS).srcSet}
                      sizes="300px"
                      fetchPriority="high"
                      alt={`לוגו ${p.brand.name}`}
                      width={p.brand.width}
                      height={p.brand.height}
                    />
                  ) : (
                    <div className="brandslot" role="img" aria-label={`לוגו ${p.brand.name}`}>
                      <b>{p.brand.name}</b>
                    </div>
                  ))}
                {p.eyebrow ? <div className="eyebrow">{p.eyebrow}</div> : null}
                <h1 className="c-title">{p.heroTitle || c.title}</h1>
              </div>
              <div className="c-rest">
                <p className="c-lead">{p.lead || c.summary}</p>
                <div className="cta">
                  {hasBlocks ? (
                    <>
                      {!detailsUnderIntro && (
                        <a className="btn teal" data-mag href="#course-info">
                          לפרטי הקורס
                        </a>
                      )}
                      <a className="btn" data-mag href="#course-details">
                        להרשמה
                      </a>
                    </>
                  ) : (
                    <a className="btn" data-mag href="#course-details">
                      פרטים והרשמה
                    </a>
                  )}
                </div>
              </div>
            </div>
            {hasAd ? (
              <div className="c-poster">
                <Poster ad={p.ad!} />
              </div>
            ) : (
              <div className="c-art" aria-hidden="true">
                <div className="orb">
                  <i /><i /><i /><i /><b />
                </div>
                <span className="dot d1" />
                <span className="dot d2" />
                <span className="dot d3" />
              </div>
            )}
          </div>
        </div>
        {cueHref && (
          <a className="scrollcue" href={cueHref} aria-label="להמשך הדף">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
        )}
      </section>

      {p.intro && (p.intro.image?.image || p.intro.caption || p.intro.people?.length || p.intro.paragraphs?.length) && (
        <section className="sec c-intro" id="course-intro">
          <div className="wrap">
            <figure className="ci-fig rv">
              {p.intro.image?.image && <Figure img={p.intro.image} className="ci-img" />}
              {p.intro.caption && <figcaption>{p.intro.caption}</figcaption>}
            </figure>
            {p.intro.people?.map((m) => (
              <figure key={m.caption} className={`ci-fig ci-person rv${m.image?.image ? "" : " nophoto"}`}>
                {m.image?.image && <Figure img={m.image} className="ci-img" />}
                <figcaption className={m.strong || !m.image?.image ? "strong" : undefined}>{m.caption}</figcaption>
              </figure>
            ))}
            {p.intro.paragraphs && p.intro.paragraphs.length > 0 && (
              <div className="ci-text rv">
                {p.intro.paragraphs.map((x) => (
                  <p key={x}>{x}</p>
                ))}
              </div>
            )}
            {detailsUnderIntro && (
              <div className="ci-cta rv">
                <a className="btn teal" data-mag href="#course-info">
                  לפרטי הקורס
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {p.blocks && p.blocks.length > 0 && (
        <section className="sec cblocks" id="course-info">
          <div className="page">
            <div className="wrap">
              {p.blocks.map((b, i) => (
                <div className="cblock-wrap" key={b.title}>
                  <article className={`cblock rv ${b.tone === "pink" ? "pink" : "teal"}`} style={vars({ "--d": `${(i * 0.06).toFixed(2)}s` })}>
                    <h2>{b.title}</h2>
                    {b.intro && <p className="cb-intro"><Rich text={b.intro} /></p>}
                    {b.paragraphs?.map((x) => (
                      <p key={x}><Rich text={x} /></p>
                    ))}
                    {b.items && b.items.length > 0 && (
                      <>
                        {b.itemsTitle && <h3>{b.itemsTitle}</h3>}
                        <ul className="cb-list">
                          {b.items.map((x) => (
                            <li key={x}><Rich text={x} /></li>
                          ))}
                        </ul>
                      </>
                    )}
                  </article>
                  {b.image?.image && <Figure img={b.image} className="cb-img rv" />}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.testimonial && p.testimonial.paragraphs.length > 0 && (
        <section className="sec c-testi" id="course-testimonial">
          <div className="wrap">
            <figure className="testi rv">
              <span className="testi-mark" aria-hidden="true">“</span>
              {p.testimonial.title && <figcaption className="testi-title">{p.testimonial.title}</figcaption>}
              <blockquote>
                {p.testimonial.paragraphs.map((x) => (
                  <p key={x}>{x}</p>
                ))}
              </blockquote>
              {p.testimonial.author && <figcaption className="testi-author">{p.testimonial.author}</figcaption>}
            </figure>
          </div>
        </section>
      )}

      {p.features && p.features.length > 0 && (
        <section className="sec">
          <div className="page">
            <div className="wrap">
              <div className="head rv">
                <div className="eyebrow">מה מחכה לך</div>
                <h2>
                  {p.featuresTitle || "מה מחכה לך"} <span className="hl">{p.featuresHighlight}</span>
                </h2>
              </div>
              <div className="feats">
                {p.features.map((f, i) => (
                  <article className="feat rv" key={f.title} style={vars({ "--d": `${(i * 0.08).toFixed(2)}s` })}>
                    <div className="fi">
                      <FeatureGlyph name={f.icon} />
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="sec band cband" id="course-details" style={vars({ "--prev": "var(--bg)" })}>
        <div className="page">
          <div className="wrap c-reg">
            <div className="rv">
              <div className="eyebrow">פרטים והרשמה</div>
              <h2>
                {p.detailsTitle || "מוכנה להתחיל?"} <span className="free">{p.detailsHighlight || "נשמח לראות אותך"}</span>
              </h2>
              {detailsLead && (
                <p className="c-lead" style={{ marginTop: 14 }}>
                  {detailsLead}
                </p>
              )}
            </div>
            <div className="route rv" style={vars({ "--d": ".1s" })}>
              <div className="kv">
                <div><small>מועד פתיחה</small><b>{d.start || (c.startDate ? formatDateHe(c.startDate) : SOON)}</b></div>
                <div><small>מקום</small><b>{d.place || SOON}</b></div>
                <div><small>משך הקורס</small><b>{d.duration || SOON}</b></div>
                <div><small>עלות</small><b>{d.price || SOON}</b></div>
              </div>
              <div className="acts">
                <a className="btn" href={waHref(ct.whatsapp)} target="_blank" rel="noopener">
                  וואטסאפ {ct.whatsapp}
                </a>
                <a className="btn ghost" href={telHref(p.registerPhone || ct.phone)}>
                  טלפון {p.registerPhone || ct.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
