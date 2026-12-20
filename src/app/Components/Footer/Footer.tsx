import React from "react";
import { profile } from "@/app/data/resume";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="socials">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin-in" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fa-brands fa-github" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <i className="fa-regular fa-envelope" />
          </a>
        </div>
        <p>
          Designed &amp; built by {profile.name} · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
