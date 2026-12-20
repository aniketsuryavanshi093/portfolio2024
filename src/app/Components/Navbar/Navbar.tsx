"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "history", label: "History" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [isHome]);

  if (!isHome) {
    return (
      <nav className="nav" aria-label="Main navigation">
        <Link href="/" className="nav__link active">
          <i className="fa-solid fa-arrow-left" /> &nbsp;Back to portfolio
        </Link>
      </nav>
    );
  }

  return (
    <nav className="nav" aria-label="Main navigation">
      <Link href="/#home" className="nav__logo" aria-label="Home">
        AS
      </Link>
      {LINKS.map((l) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          className={`nav__link ${active === l.id ? "active" : ""}`}
        >
          {l.label}
        </a>
      ))}
      <a href="/Aniket_Suryavanshi_Resume.pdf" target="_blank" rel="noopener noreferrer" className="nav__link nav__cta">
        Resume
      </a>
    </nav>
  );
}
