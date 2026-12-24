import Image from "next/image";
import studio from "../assets/studio-hero.webp";

export default function Hero() {
  return (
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
  );
}
