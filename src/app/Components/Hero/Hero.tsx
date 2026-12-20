/* eslint-disable @next/next/no-img-element */
import React from "react";
import Build from "../Builder/Build";
import { marqueeItems, profile, roles, yearsOfExperience } from "@/app/data/resume";

export default function Hero() {
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <section id="home" className="hero section" style={{ position: "relative" }}>
        <div className="wrap hero__grid">
          <div>
            <Build label="Hero Intro" tool="Text" auto={{ delay: 500, duration: 1400 }}>
              <div>
                <span className="hero__badge">
                  <i /> {profile.status}
                </span>
                <h1 className="hero__title">
                  <span className="hero__hi">Hi, I&apos;m</span>
                  <span className="grad-text hero__name">Aniket Suryavanshi</span>
                </h1>
                <div className="rotator" aria-label="What I build">
                  <div className="rotator__inner">
                    {[...roles, roles[0]].map((r, i) => (
                      <span key={i}>{r}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Build>

            <div style={{ marginTop: 20 }}>
              <Build label="Summary" tool="Text" auto={{ delay: 1500, duration: 1300 }}>
                <p className="hero__summary" style={{ margin: 0 }}>
                  {profile.summary}
                </p>
              </Build>
            </div>

            <div style={{ marginTop: 32 }}>
              <Build label="Actions" tool="Button" auto={{ delay: 2500, duration: 1000 }}>
                <div>
                  <div className="hero__actions" style={{ marginTop: 0 }}>
                    <a href="#projects" className="btn btn--primary">
                      View my work <i className="fa-solid fa-arrow-right" />
                    </a>
                    <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn">
                      <i className="fa-solid fa-download" /> Download resume
                    </a>
                  </div>
                  <div className="hero__stats">
                    <div className="stat">
                      <b>{yearsOfExperience()}</b>
                      <span>Years building</span>
                    </div>
                    <div className="stat">
                      <b>IBM</b>
                      <span>Banking &amp; finance</span>
                    </div>
                    <div className="stat">
                      <b>GenAI</b>
                      <span>RAG · Agents · MCP</span>
                    </div>
                  </div>
                </div>
              </Build>
            </div>
          </div>

          <div className="hero__visual">
            <Build label="Avatar" tool="Image" auto={{ delay: 1000, duration: 1500 }}>
              <div style={{ display: "grid", placeItems: "center", padding: "40px 10px" }}>
                <div className="orbit orbit--1">
                  <i />
                </div>
                <div className="orbit orbit--2">
                  <i />
                </div>
                <div className="avatar">
                  <img src="/images/myprofile.jpg" alt="Aniket Suryavanshi" />
                </div>
              </div>
            </Build>
          </div>
        </div>
        <div className="scroll-hint" aria-hidden="true">
          <i />
          Scroll to build
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <span>
            {loop.slice(0, marqueeItems.length).map((m, i) => (
              <em key={i} style={{ fontStyle: "normal" }}>
                {m}
              </em>
            ))}
          </span>
          <span>
            {loop.slice(marqueeItems.length).map((m, i) => (
              <em key={i} style={{ fontStyle: "normal" }}>
                {m}
              </em>
            ))}
          </span>
        </div>
      </div>
    </>
  );
}
