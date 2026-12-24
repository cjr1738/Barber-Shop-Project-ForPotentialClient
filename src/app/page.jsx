import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Services from "../components/services";
import Visit from "../components/visit";
import "../App.css";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="home">
        <Hero />
        <Services />
        <Visit />
      </main>
    </>
  );
}
