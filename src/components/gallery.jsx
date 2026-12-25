"use client";

import { useState } from "react";
import Image from "next/image";
import fade from "../assets/gallery/fade-beard.webp";
import beard from "../assets/gallery/beard-trim.webp";
import PhotoViewer from "./photo-viewer";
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
];

export default function Gallery() {
  const [index, setIndex] = useState(null);

  return (
    <section id="work" aria-label="Haircut gallery" className={styles.gallery}>
      <div className={styles.grid}>
        {photos.map(({ src, title, alt }, photoIndex) => (
          <button
            key={title}
            type="button"
            aria-label={`Enlarge ${title}`}
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              setIndex(photoIndex);
            }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 78rem) 45vw, 35rem"
            />
            <span className={styles.caption}>
              {title}
              <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>

      {index !== null && (
        <PhotoViewer
          label="Kuttingtrim photo gallery"
          photos={photos}
          index={index}
          onChange={setIndex}
        />
      )}
    </section>
  );
}


// Not in use as of now - INACTIVE CODE