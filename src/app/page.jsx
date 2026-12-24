import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Services from "../components/services";
import Gallery from "../components/gallery";
import "../App.css";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="home">
        <Hero />
        <Services />
        <Gallery />
      </main>
    </>
  );
}
