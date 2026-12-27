"use client";

import Image from "next/image";
import { useState } from "react";
import { products, productBookingOptions } from "../data/products";
import PhotoViewer from "./photo-viewer";
import styles from "./products.module.css";

export default function Products() {
  const [index, setIndex] = useState(null);

  return (
    <>
      <div className={styles.bookingOptions}>
        <h4>Book these products on Square with your appointment</h4>
        <p>Add the respective item to your booking and ask Damonte about specific items after purchase.</p>
        <ul role="list">
          {productBookingOptions.map(({ name, price, bookingUrl }) => (
            <li key={name}>
              <a className="action-link" href={bookingUrl}>
                {name} · ${price}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ul role="list" className={styles.products} aria-label="L3VEL3 products">
        {products.map(({ title, price, maxPrice, description, src, alt }, i) => (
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
                <div className={styles.priceRow} data-range={Boolean(maxPrice)}>
                  <h4>{title}</h4>
                  <span className={styles.price}>
                    ${price}
                    {maxPrice && `-$${maxPrice}`}
                  </span>
                </div>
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
