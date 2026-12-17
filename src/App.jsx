import { useState } from "react";
import "./App.css";
import studio from "./assets/studio.jpg";
import logo from "./assets/kuttingtrim.png";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <a href="#home">
          <img src={logo} alt="Kuttingtrim home" />
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#visit">Visit</a>
        </nav>

        <a className="nav-booking" href="https://kuttingtrim.square.site">
          Book Now <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="home">
        <img src={studio} alt="" />
      </main>
    </>
  );
}

export default App;
