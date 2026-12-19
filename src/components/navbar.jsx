"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import logo from "../assets/kuttingtrim.png";

export default function Navbar() {
  // State for controlling the mobile menu (keeps the menu closed until clicked)
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  function handleKeyDown(event) {
    // Closes the menu when you hit the Escape key
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header className="navbar" onKeyDown={handleKeyDown}>
      <a href="#home">
        <Image
          src={logo}
          alt="Kuttingtrim home"
          sizes="(max-width: 768px) 120px, 170px"
          loading="eager"
        />
      </a>
      {/* Hamburger menu button for mobile */}
      <button
        ref={menuButtonRef}
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
      </button>
      <nav id="main-navigation" aria-label="Main navigation">
        <a href="#services" onClick={() => setMenuOpen(false)}>
          Services
        </a>

        <a href="#work" onClick={() => setMenuOpen(false)}>
          Work
        </a>

        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>

        <a href="#visit" onClick={() => setMenuOpen(false)}>
          Visit
        </a>
      </nav>

      <a className="nav-booking" href="https://kuttingtrim.square.site">
        Book Now <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
