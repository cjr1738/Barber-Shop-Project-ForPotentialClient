import Image from "next/image";
import signature from "../assets/kuttingtrim-neon.svg";
import damonte from "../assets/damonte.png";
import styles from "./about.module.css";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={styles.about}
    >
      <div className={styles.intro}>
        <p className={styles.eyebrow}>Behind the chair</p>

        <h2 id="about-heading">
          Meet <em>Damonte.</em>
        </h2>
      </div>

      <figure className={styles.portrait}>
        <Image
          className={styles.photo}
          src={damonte}
          alt="Damonte standing behind a client in the barber chair at Kuttingtrim."
          sizes="(max-width: 850px) 89vw, 435px"
        />

        <Image
          className={styles.signature}
          src={signature}
          alt=""
          aria-hidden="true"
          sizes="(max-width: 488px) 41vw, (max-width: 850px) 200px, (max-width: 1190px) 17vw, 200px"
        />
      </figure>

      <div className={styles.story}>
        <p>
          I started Kuttingtrim in 2005. I’ve spent more than seven years
          cutting and styling hair in West Hollywood, and these days you’ll find
          me in my private studio near the Virginia Beach Oceanfront.
        </p>

        <p>
          It’s just me and one chair here. Maybe you know exactly how you like
          your fade. Maybe you’re ready for something different. Either way,
          we’ll talk it through before I pick up the clippers.
        </p>

        <p>
          I love a good conversation, but my favorite part is that first look in
          the mirror when you see the cut and smile.
        </p>

        <p className={styles.closing}>
          First time in my chair? You’re already family.
        </p>
      </div>
    </section>
  );
}
