"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import logo from "../assets/kuttingtrim.png";
import ArrowUpRight from "./arrow-up-right";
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
    <header
      className="navbar"
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        // Keep the menu from hiding the page when Tab leaves the header.
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setMenuOpen(false);
        }
      }}
    >
      <a href="#home" onClick={() => setMenuOpen(false)}>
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

        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>
        
        <a href="#visit" onClick={() => setMenuOpen(false)}>
          Visit
        </a>
      </nav>

      <div className="nav-actions">
        <a
          className="nav-instagram"
          aria-label="@KuttingTrim on Instagram"
          href="https://www.instagram.com/kuttingtrim/"
        >
          <svg
            aria-hidden="true"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4.25" />
            <circle
              cx="17.5"
              cy="6.5"
              r="1.15"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </a>
        <a
          className="nav-booking action-link"
          href="https://kuttingtrim.square.site"
        >
          Book Now
          <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
