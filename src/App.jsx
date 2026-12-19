"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import "./App.css";
import studio from "./assets/studio.jpg";
import logo from "./assets/kuttingtrim.png";

// App component for the Kuttingtrim website
function App() {
  // State for controlling the mobile menu (keeps the menu closed until clicked)
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  }

  return (
    <>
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

      {/* Hero section, showing off the studio and the booking info/link */}

      <main id="home">
        <section className="hero">
          <Image
            className="hero-image"
            src={studio}
            alt=""
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />

          <div className="hero-content">
            <p className="hero-location">Virginia Beach, VA</p>

            <h1>
              Premium Kuts
              <br />
              <em>since 2005.</em>
            </h1>

            <p className="hero-tagline">Good Music. Good Vibes. Good Convos.</p>

            <a className="hero-booking" href="https://kuttingtrim.square.site">
              Book with Damonte
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
