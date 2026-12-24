"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import fade from "../assets/gallery/fade-beard.webp";
import beard from "../assets/gallery/beard-trim.webp";
import taper from "../assets/gallery/low-taper.webp";
import studio from "../assets/studio.jpg";
import styles from "./gallery.module.css";

const photos = [
  {
    src: fade,
    title: "Fade & Beard",
    alt: "Short curls with a clean temple fade and a full, shaped beard.",
  },
  {
    src: beard,
    title: "Beard Trim",
    alt: "Side view of a shaved head and a salt-and-pepper beard with a defined cheek line.",
  },
  {
    src: taper,
    title: "Low Taper",
    alt: "Swept-back dark hair tapering close around the ear and neckline.",
  },
  {
    src: studio,
    title: "Studio Preview",
    alt: "Studio concept showing a black barber chair below a pink Kuttingtrim sign.",
  },
];

export default function Gallery() {
  const viewer = useRef(null);
  const [index, setIndex] = useState(null);
  const current = photos[index];

  function openPhoto(event, photoIndex) {
    // Give focus back to this photo when the viewer closes.
    event.currentTarget.focus({ preventScroll: true });
    setIndex(photoIndex);
    viewer.current.showModal();
  }

  function changePhoto(step) {
    // Wrap around when you reach either end of the gallery.
    setIndex((previous) => (previous + step + photos.length) % photos.length);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") changePhoto(-1);
    if (event.key === "ArrowRight") changePhoto(1);
  }

  return (
    <section id="work" aria-labelledby="work-heading" className={styles.gallery}>
      <div className={styles.heading}>
        <h2 id="work-heading">
          The <em>Work</em>
        </h2>
        <a href="https://www.instagram.com/kuttingtrim/">
          @kuttingtrim <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className={styles.grid}>
        {photos.map(({ src, title, alt }, photoIndex) => (
          <button
            key={title}
            type="button"
            className={src === studio ? styles.studio : undefined}
            aria-label={`Enlarge ${title}`}
            aria-haspopup="dialog"
            onClick={(event) => openPhoto(event, photoIndex)}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes={
                src === studio
                  ? "(max-width: 40rem) 45vw, (max-width: 78rem) 90vw, 70rem"
                  : "(max-width: 40rem) 45vw, (max-width: 78rem) 30vw, 23rem"
              }
            />
            <span className={styles.caption}>
              {title}
              <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={viewer}
        className={styles.viewer}
        aria-label="Kuttingtrim photo gallery"
        onKeyDown={handleKeyDown}
        onClose={() => setIndex(null)}
      >
        <button type="button" onClick={() => viewer.current.close()}>
          Close <span aria-hidden="true">×</span>
        </button>
        {current && (
          <Image
            key={current.title}
            src={current.src}
            alt={current.alt}
            sizes="(max-width: 70rem) 94vw, 70rem"
            loading="eager"
          />
        )}
        <div className={styles.controls}>
          <button type="button" aria-label="Previous photo" onClick={() => changePhoto(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <span aria-live="polite" aria-atomic="true">{current?.title}</span>
          <button type="button" aria-label="Next photo" onClick={() => changePhoto(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </dialog>
    </section>
  );
}
