"use client";

import Image from "next/image";
import { useState } from "react";
import { products } from "../data/products";
import PhotoViewer from "./photo-viewer";
import styles from "./products.module.css";

export default function Products() {
  const [index, setIndex] = useState(null);

  return (
    <>
      <ul className={styles.products} aria-label="L3VEL3 products">
        {products.map(({ title, price, variant, description, src, alt }, i) => (
          <li key={title}>
            <button
              type="button"
              aria-label={`Enlarge ${title} photo`}
              aria-haspopup="dialog"
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true });
                setIndex(i);
              }}
            >
              <Image src={src} alt={alt} sizes="(max-width: 600px) 104px, 160px" />
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <circle cx="10" cy="10" r="6.5" />
                <path d="m15 15 6 6M7 10h6m-3-3v6" />
              </svg>
            </button>
            <div>
              <div className={styles.pricing}>
                <div className={styles.priceRow}>
                  <h4>{title}</h4>
                  <span className={styles.price}>${price}</span>
                </div>
                {variant && (
                  <div className={styles.priceRow}>
                    <span>{variant.name}</span>
                    <span className={styles.price}>${variant.price}</span>
                  </div>
                )}
              </div>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
      {index !== null && (
        <PhotoViewer
          label="L3VEL3 products"
          photos={products}
          index={index}
          onChange={setIndex}
        />
      )}
    </>
  );
}
