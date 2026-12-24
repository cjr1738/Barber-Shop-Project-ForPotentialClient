import { getImageProps } from "next/image";
import wallpaper from "../assets/studio-hero-mobile.webp";

export default function Hero() {
  const { props: desktopImage } = getImageProps({
    src: wallpaper,
    alt: "",
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });
  const { props: mobileImage } = getImageProps({
    src: wallpaper,
    alt: "",
    sizes: "100vw",
  });

  return (
    <section className="hero">
      <picture className="hero-image">
        <source
          media="(max-width: 768px)"
          srcSet={mobileImage.srcSet}
          sizes={mobileImage.sizes}
          width={mobileImage.width}
          height={mobileImage.height}
        />
        <img {...desktopImage} />
      </picture>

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
