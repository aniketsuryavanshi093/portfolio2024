import React from "react";
import Build from "../Builder/Build";
import { profile, services, skillGroups } from "@/app/data/resume";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="about__grid">
          <div>
            <Build label="About Heading" tool="Text">
              <div>
                <span className="eyebrow">About me</span>
                <h2 className="h2">
                  Shipping banking-grade software with a <span className="grad-text">GenAI edge</span>
                </h2>
                <p className="lead">{profile.summary}</p>
              </div>
            </Build>

            <div className="about__facts">
              {[
                { k: "Location", v: profile.location },
                { k: "Email", v: profile.email },
                { k: "Phone", v: profile.phone },
                { k: "Languages", v: "English, Hindi (Fluent)" },
              ].map((f, i) => (
                <Build key={f.k} label={f.k} tool="Card" order={i}>
                  <div className="fact">
                    <small>{f.k}</small>
                    <b>{f.v}</b>
                  </div>
                </Build>
              ))}
            </div>
          </div>

          <div className="services">
            {services.map((s, i) => (
              <Build key={s.title} label={s.title} tool="Card" order={i}>
                <div className="card">
                  <div className="service__icon">
                    <i className={s.icon} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Build>
            ))}
          </div>
        </div>

        <div className="skills">
          {skillGroups.map((g, i) => (
            <Build key={g.title} label={`${g.title} Skills`} tool="Panel" order={i % 2}>
              <div className="card">
                <div className="skill__head">
                  <i className={g.icon} />
                  <h3>{g.title}</h3>
                </div>
                <div className="chips">
                  {g.items.map((it) => (
                    <span key={it} className="chip">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Build>
          ))}
        </div>
      </div>
    </section>
  );
}
