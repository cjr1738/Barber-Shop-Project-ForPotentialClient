import Navbar from "../components/navbar";
import Hero from "../components/hero";
import "../App.css";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="home">
        <Hero />
      </main>
    </>
  );
}