/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import Build from "../Builder/Build";
import { projects } from "@/app/data/resume";
import { profile } from "@/app/data/resume";

const GH_USER = "aniketsuryavanshi093";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Build label="Projects Heading" tool="Text">
          <div>
            <span className="eyebrow">Projects</span>
            <h2 className="h2">
              Things I&apos;ve <span className="grad-text">designed &amp; shipped</span>
            </h2>
            <p className="lead">
              Side projects and experiments, from schema diagramming to Kanban collaboration.
            </p>
          </div>
        </Build>

        <div className="projects">
          {projects.map((p, i) => (
            <Build key={p.slug} label={p.title} tool="Frame" order={i}>
              <article className="card project">
                <div className="project__shot">
                  {p.image ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" /> : <div className="project__soon"><i className="fa-solid fa-hammer" /><span>Case study coming soon</span></div>}
                </div>
                <div className="project__body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="chips">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="project__links">
                    <Link href={`/project/${p.slug}`} prefetch={false}>
                      <i className="fa-solid fa-book-open" /> Case study
                    </Link>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer">
                        <i className="fa-solid fa-arrow-up-right-from-square" /> Live
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>
                        <i className="fa-brands fa-github" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Build>
          ))}
        </div>

        <div className="github-row">
          <Build label="GitHub Streak" tool="Widget">
            <div className="card">
              <h3>My Streak</h3>
              <img
                alt="GitHub streak"
                loading="lazy"
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${GH_USER}&theme=dark&background=00000000&hide_border=true`}
              />
            </div>
          </Build>
          <Build label="GitHub Stats" tool="Widget" order={1}>
            <div className="card">
              <h3>My Git Stats</h3>
              <img
                alt="GitHub stats"
                loading="lazy"
                src={`https://github-readme-stats.vercel.app/api?username=${GH_USER}&show_icons=true&theme=dark&bg_color=00000000&hide_border=true`}
              />
            </div>
          </Build>
        </div>
        <p className="lead" style={{ textAlign: "center", marginInline: "auto" }}>
          More on{" "}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="grad-text">
            GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
