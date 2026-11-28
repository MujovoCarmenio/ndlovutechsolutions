"use client";

import { useState } from "react";
import Brand from "./Brand";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#top" className="brand-lockup" aria-label="ndlovu tech solutions">
          <Brand size={44} />
          <span className="brand-lockup__name">ndlovu tech solutions</span>
        </a>

        <nav className={`nav__links ${menuOpen ? "is-open" : ""}`}>
          <a href="#capacidades" onClick={() => setMenuOpen(false)}>
            Capacidades
          </a>
          <a href="#stack" onClick={() => setMenuOpen(false)}>
            Stack
          </a>
          <a href="#trabalho" onClick={() => setMenuOpen(false)}>
            Trabalho
          </a>
          <a
            href="#contacto"
            className="nav__cta"
            onClick={() => setMenuOpen(false)}
          >
            Fale connosco
          </a>
        </nav>

        <button
          className="nav__toggle"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
