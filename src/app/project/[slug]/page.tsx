/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Build from "../../Components/Builder/Build";
import BuilderCursor from "../../Components/Builder/BuilderCursor";
import Footer from "../../Components/Footer/Footer";
import { caseStudies, getCaseStudy, type Shot } from "@/app/data/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCaseStudy(params.slug);
  return {
    title: c ? `${c.title} | Aniket Suryavanshi` : "Project | Aniket Suryavanshi",
    description: c?.tagline,
  };
}

function Browser({ shot, priority }: { shot: Shot; priority?: boolean }) {
  return (
    <figure className="browser">
      <div className="browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{shot.url ?? "preview"}</span>
      </div>
      <img
        src={shot.src}
        alt={shot.alt}
        width={shot.w}
        height={shot.h}
        loading={priority ? "eager" : "lazy"}
      />
    </figure>
  );
}

function Phone({ shot }: { shot: Shot }) {
  return (
    <figure className="phone">
      <div className="phone__notch" aria-hidden="true" />
      <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" />
    </figure>
  );
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();

  const idx = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const prev = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length];
  const gallery = c.shots.filter((s) => s.kind !== "phone");
  const phones = c.shots.filter((s) => s.kind === "phone");

  return (
    <main>
      <BuilderCursor />

      <section className="pj-hero">
        <div className="wrap">
          <Build label="Project Header" tool="Text" auto={{ delay: 400, duration: 1300 }}>
            <div>
              <Link href="/#projects" className="pj-back">
                <i className="fa-solid fa-arrow-left" /> All projects
              </Link>
              <span className="eyebrow">Case study</span>
              <h1 className="pj-title">
                <span className="grad-text">{c.title}</span>
              </h1>
              <p className="pj-tagline">{c.tagline}</p>
              <div className="pj-actions">
                {c.live && (
                  <a href={c.live} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                    Visit live site <i className="fa-solid fa-arrow-up-right-from-square" />
                  </a>
                )}
                {c.github && (
                  <a href={c.github} target="_blank" rel="noopener noreferrer" className="btn">
                    <i className="fa-brands fa-github" /> Source code
                  </a>
                )}
              </div>
            </div>
          </Build>

          {c.hero && (
            <div className="pj-hero__shot">
              <Build label="Hero Screenshot" tool="Image" auto={{ delay: 1200, duration: 1600 }}>
                <Browser shot={c.hero} priority />
              </Build>
            </div>
          )}
        </div>
      </section>

      <section className="section pj-section">
        <div className="wrap pj-overview">
          <Build label="Overview" tool="Text">
            <div>
              <span className="eyebrow">Overview</span>
              <h2 className="h2">What it is</h2>
              {c.summary.map((p) => (
                <p key={p} className="lead">
                  {p}
                </p>
              ))}
            </div>
          </Build>

          <Build label="Project Facts" tool="Panel" order={1}>
            <aside className="card pj-facts">
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>{c.role}</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{c.type}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>
                    <span className="chips">
                      {c.stack.map((s) => (
                        <span key={s} className="tag">
                          {s}
                        </span>
                      ))}
                    </span>
                  </dd>
                </div>
              </dl>
            </aside>
          </Build>
        </div>

        {c.comingSoon && (
          <div className="wrap" style={{ marginTop: 40 }}>
            <Build label="Coming Soon" tool="Panel">
              <div className="card pj-soon">
                <i className="fa-solid fa-hammer" />
                <h3>Case study in progress</h3>
                <p>Screenshots and a feature walkthrough will land here soon. The source code is already on GitHub.</p>
              </div>
            </Build>
          </div>
        )}
      </section>

      {c.highlights.length > 0 && (
        <section className="section pj-section">
          <div className="wrap">
            <Build label="Features Heading" tool="Text">
              <div>
                <span className="eyebrow">Features</span>
                <h2 className="h2">
                  What <span className="grad-text">stands out</span>
                </h2>
              </div>
            </Build>
            <div className="pj-features">
              {c.highlights.map((h, i) => (
                <Build key={h.title} label={h.title} tool="Card" order={i % 3}>
                  <div className="card">
                    <div className="service__icon">
                      <i className={h.icon} />
                    </div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </Build>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.shots.length > 0 && (
        <section className="section pj-section">
          <div className="wrap">
            <Build label="Gallery Heading" tool="Text">
              <div>
                <span className="eyebrow">Gallery</span>
                <h2 className="h2">
                  Inside the <span className="grad-text">product</span>
                </h2>
              </div>
            </Build>
            <div className="pj-gallery">
              {gallery.map((s, i) => (
                <div key={s.src} className={s.kind === "wide" ? "pj-gallery__wide" : ""}>
                  <Build label={s.caption} tool="Image" order={i % 2}>
                    <div>
                      <Browser shot={s} />
                      <p className="pj-caption">{s.caption}</p>
                    </div>
                  </Build>
                </div>
              ))}
              {phones.map((s) => (
                <div key={s.src} className="pj-gallery__phone">
                  <Build label={s.caption} tool="Image">
                    <div>
                      <Phone shot={s} />
                      <p className="pj-caption">{s.caption}</p>
                    </div>
                  </Build>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.takeaway.length > 0 && (
        <section className="section pj-section">
          <div className="wrap">
            <Build label="Takeaway" tool="Panel">
              <div className="card glow-border pj-takeaway">
                <span className="eyebrow">Takeaway</span>
                <h2 className="h2">What I learned</h2>
                <ul>
                  {c.takeaway.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </Build>
          </div>
        </section>
      )}

      <section className="section pj-section pj-nav">
        <div className="wrap">
          <Build label="More Projects" tool="Panel">
            <div className="pj-nav__grid">
              <Link href={`/project/${prev.slug}`} className="card pj-nav__card">
                <small>
                  <i className="fa-solid fa-arrow-left" /> Previous
                </small>
                <h3>{prev.title}</h3>
              </Link>
              <Link href={`/project/${next.slug}`} className="card pj-nav__card pj-nav__card--next">
                <small>
                  Next <i className="fa-solid fa-arrow-right" />
                </small>
                <h3>{next.title}</h3>
              </Link>
            </div>
          </Build>
        </div>
      </section>

      <Footer />
    </main>
  );
}
