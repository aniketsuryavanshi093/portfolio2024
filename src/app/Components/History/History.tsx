"use client";

import React, { useEffect, useRef } from "react";
import Build from "../Builder/Build";
import { registerProgress } from "../Builder/engine";
import { courses, education, experience, languages } from "@/app/data/resume";

export default function History() {
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rail.current) return;
    return registerProgress(rail.current);
  }, []);

  return (
    <section id="history" className="section">
      <div className="wrap">
        <Build label="History Heading" tool="Text">
          <div>
            <span className="eyebrow">History</span>
            <h2 className="h2">
              My journey, <span className="grad-text">built commit by commit</span>
            </h2>
            <p className="lead">
              From a frontend internship to full stack engineering on large banking and finance platforms.
            </p>
          </div>
        </Build>

        <div className="timeline" ref={rail}>
          <div className="timeline__rail" aria-hidden="true" />
          {experience.map((e) => (
            <div key={e.id} className="tl-item">
              <span className={`tl-dot ${e.current ? "tl-dot--live" : ""}`} aria-hidden="true" />
              <div className="tl-card">
                <Build label={e.company} tool="Timeline">
                  <div className="card glow-border">
                    <span className="tl-period">
                      <i className="fa-regular fa-calendar" /> {e.period}
                      {e.current && <span className="tl-live">Current</span>}
                    </span>
                    <h3>{e.role}</h3>
                    <div className="tl-company grad-text">{e.company}</div>
                    {e.groups.map((g, gi) => (
                      <div key={gi} className="tl-group">
                        {g.title && <h4>{g.title}</h4>}
                        <ul>
                          {g.points.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="chips">
                      {e.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Build>
              </div>
            </div>
          ))}
        </div>

        <div className="edu">
          <Build label="Education" tool="Panel">
            <div className="card">
              <h3>Education</h3>
              <div className="edu__list" style={{ marginTop: 18 }}>
                {education.map((ed) => (
                  <div key={ed.title} className="edu__item">
                    <i className={ed.icon} />
                    <div>
                      <small>{ed.period}</small>
                      <h3 style={{ fontSize: 17, margin: "2px 0 4px" }}>{ed.title}</h3>
                      <p>{ed.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Build>

          <Build label="Courses & Languages" tool="Panel" order={1}>
            <div className="card">
              <h3>Courses &amp; Languages</h3>
              <ul className="course-list">
                {courses.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" />
                    {c}
                  </li>
                ))}
              </ul>
              <div className="chips" style={{ marginTop: 16 }}>
                {languages.map((l) => (
                  <span key={l.name} className="tag">
                    {l.name} · {l.level}
                  </span>
                ))}
              </div>
            </div>
          </Build>
        </div>
      </div>
    </section>
  );
}
