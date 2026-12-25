"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./photo-viewer.module.css";

export default function PhotoViewer({ label, photos, index, onChange }) {
  const viewer = useRef(null);
  const current = photos[index];

  // The browser handles Escape and returns focus to the opening button.
  useEffect(() => {
    viewer.current.showModal();
  }, []);

  function changePhoto(step) {
    // Wrap around when you reach either end of the list.
    onChange((index + step + photos.length) % photos.length);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") changePhoto(-1);
    if (event.key === "ArrowRight") changePhoto(1);
  }

  return (
    <dialog
      ref={viewer}
      className={styles.viewer}
      aria-label={label}
      onKeyDown={handleKeyDown}
      onClose={() => onChange(null)}
    >
      <button type="button" onClick={() => viewer.current.close()}>
        Close <span aria-hidden="true">×</span>
      </button>
      <Image
        key={current.title}
        src={current.src}
        alt={current.alt}
        sizes="(max-width: 70rem) 94vw, 68rem"
        loading="eager"
      />
      <div className={styles.controls}>
        <button type="button" aria-label="Previous photo" onClick={() => changePhoto(-1)}>
          <span aria-hidden="true">←</span>
        </button>
        <span aria-live="polite" aria-atomic="true">
          {current.title}
          <span className="sr-only">, photo {index + 1} of {photos.length}</span>
        </span>
        <button type="button" aria-label="Next photo" onClick={() => changePhoto(1)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </dialog>
  );
}
