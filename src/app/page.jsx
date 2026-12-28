import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Services from "../components/services";
import About from "../components/about";
import Visit from "../components/visit";
import "../App.css";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="home" tabIndex={-1}>
        <Hero />
        <Services />
        <About />
        <Visit />
      </main>
    </>
  );
}
