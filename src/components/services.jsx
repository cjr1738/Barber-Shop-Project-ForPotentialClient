import { services } from "../data/services";
import Accordion from "./accordion";
import styles from "./services.module.css";

function ServiceList({ items }) {
  return (
    <ul className={styles.list}>
      {items.map(({ id, name, description, price, duration }) => (
        <li key={id}>
          <strong className={styles.name}>{name}</strong>
          <span className={styles.price}>${price}</span>
          <div className={styles.info}>
            <span className={styles.duration}>{duration} min</span>
            {description && <p>{description}</p>}
          </div>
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

  return (
    <section id="services" aria-labelledby="services-heading" className={styles.services}>
      <div className={styles.heading}>
        <h2 id="services-heading">
          Services <span>&amp; Pricing</span>
        </h2>
        <a href="https://kuttingtrim.square.site">
          Book with Damonte <span aria-hidden="true">↗</span>
        </a>
      </div>
      <Accordion items={categories} />
    </section>
  );
}
