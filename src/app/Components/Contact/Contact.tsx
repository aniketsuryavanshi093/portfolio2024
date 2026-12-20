"use client";

import React, { useState } from "react";
import axios from "axios";
import Build from "../Builder/Build";
import { profile } from "@/app/data/resume";

type Status = { kind: "idle" | "ok" | "err" | "sending"; msg: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle", msg: "" });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus({ kind: "sending", msg: "Sending…" });
    try {
      const res = await axios.post("/api/contact", {
        Name: data.get("name"),
        Email: data.get("email"),
        Message: data.get("message"),
        Date: new Date().toString(),
      });
      if (res.status === 200) {
        form.reset();
        setStatus({ kind: "ok", msg: "Thanks! Your message is on its way." });
      } else {
        setStatus({ kind: "err", msg: "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ kind: "err", msg: "Could not send. Email me directly instead." });
    }
  };

  const links = [
    { icon: "fa-regular fa-envelope", label: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { icon: "fa-brands fa-linkedin-in", label: "LinkedIn", text: "aniket-suryavanshi", href: profile.linkedin },
    { icon: "fa-brands fa-github", label: "GitHub", text: "aniketsuryavanshi093", href: profile.github },
    { icon: "fa-solid fa-phone", label: "Phone", text: profile.phone, href: profile.phoneHref },
  ];

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Build label="Contact Heading" tool="Text">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="h2">
              Let&apos;s build something <span className="grad-text">together</span>
            </h2>
            <p className="lead">
              Open to full stack, Java / Spring Boot, React and GenAI opportunities. Drop a message and I&apos;ll get back
              to you.
            </p>
          </div>
        </Build>

        <div className="contact__grid">
          <div className="contact__links">
            {links.map((l, i) => (
              <Build key={l.label} label={l.label} tool="Link" order={i}>
                <a
                  className="contact__link"
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  <i className={l.icon} />
                  <div>
                    <small>{l.label}</small>
                    <span>{l.text}</span>
                  </div>
                </a>
              </Build>
            ))}
          </div>

          <Build label="Contact Form" tool="Form" order={1}>
            <form className="card glow-border form" onSubmit={submit}>
              <div className="field">
                <input id="c-name" name="name" type="text" placeholder=" " required autoComplete="off" />
                <label htmlFor="c-name">Your name</label>
              </div>
              <div className="field">
                <input id="c-email" name="email" type="email" placeholder=" " required autoComplete="off" />
                <label htmlFor="c-email">Email address</label>
              </div>
              <div className="field">
                <textarea id="c-msg" name="message" rows={5} placeholder=" " required />
                <label htmlFor="c-msg">Message</label>
              </div>
              <button type="submit" className="btn btn--primary" disabled={status.kind === "sending"} style={{ justifySelf: "start" }}>
                {status.kind === "sending" ? "Sending…" : "Send message"} <i className="fa-solid fa-paper-plane" />
              </button>
              <div className={`form__status ${status.kind === "ok" ? "ok" : status.kind === "err" ? "err" : ""}`} role="status">
                {status.msg}
              </div>
            </form>
          </Build>
        </div>
      </div>
    </section>
  );
}
