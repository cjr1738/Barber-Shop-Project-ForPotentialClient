import OpeningStatus from "./opening-status";
import styles from "./visit.module.css";
import ArrowUpRight from "./arrow-up-right";
export default function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-heading" className={styles.visit}>
      <h2 id="visit-heading">Location & Hours</h2>

      <address>
        550 First Colonial Rd. #23C
        <br />
        My Salon Suites, Suite 112
        <br />
        Virginia Beach, VA 23451
      </address>

      <p>
        <a href="tel:7579372610">(757) 937-2610</a>
      </p>

      <p>
        <a href="mailto:cuttingtrim82@icloud.com">cuttingtrim82@icloud.com</a>
      </p>

      <OpeningStatus />

      <a
        className={`${styles.directions} action-link`}
        aria-label="Get Directions to Kuttingtrim in Google Maps"
        href="https://www.google.com/maps/dir/?api=1&destination=36.8483517%2C-76.018457"
      >
        Get Directions 
        <ArrowUpRight />
      </a>

      <a className="skip-link" href="#after-map">Skip interactive map</a>
      <iframe
        title="Map showing Kuttingtrim at 550 First Colonial Rd, Virginia Beach, VA"
        src="https://maps.google.com/maps?q=36.8483517%2C-76.018457&z=17&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <a id="after-map" className="skip-link" href="#home">Back to top</a>
    </section>
  );
}
