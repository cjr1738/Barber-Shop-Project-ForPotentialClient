import { services } from "../data/services";
import Products from "./products";
import Accordion from "./accordion";
import styles from "./services.module.css";

function ServiceList({ items }) {
  return (
    <ul role="list" className={styles.list}>
      {items.map(({ id, name, description, price, duration, bookingUrl }) => (
        <li key={id}>
          <strong className={styles.name}>{name}</strong>
          <span className={styles.price}>${price}</span>
          <div className={styles.info}>
            <span className={styles.duration}>{duration} min</span>
            {description && <p>{description}</p>}
          </div>

          {/* Making a booking URL for each service */}
          {bookingUrl && (
            <a
              className={`${styles.bookingLink} action-link`}
              href={bookingUrl}
              aria-label={`Book ${name} on Square`}
            >
              Book this service
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Services() {
  const categories = services.map(({ id, category, items }) => ({
    value: id,
    trigger: category,
    content: <ServiceList items={items} />,
  }));

  categories.push({
    value: "products",
    trigger: "Products",
    content: <Products />,
  });

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className={styles.services}
    >
      <h2 id="services-heading" className={styles.heading}>
        Services <span>&amp; Pricing</span>
      </h2>
      <Accordion items={categories} />
    </section>
  );
}
