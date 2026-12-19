"use client";

// Adapted from 21st.dev #24907 by cnippet-dev.
// https://21st.dev/@cnippet-dev/components/v-accordion-5
import { useId, useState } from "react";
import styles from "./accordion.module.css";

function AccordionItem({ trigger, content }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className={styles.item} data-open={open}>
      <h3 className={styles.heading}>
        <button
          type="button"
          className={styles.trigger}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
        >
          <span>{trigger}</span>
          <span className={styles.indicator} aria-hidden="true" />
        </button>
      </h3>
      {/* Keep the panel mounted so CSS can finish closing it. */}
      <div className={styles.collapse} id={panelId} inert={!open}>
        <div className={styles.panel}>{content}</div>
      </div>
    </div>
  );
}

export default function Accordion({ items }) {
  return (
    <div className={styles.accordion}>
      {items.map(({ value, trigger, content }) => (
        <AccordionItem key={value} trigger={trigger} content={content} />
      ))}
    </div>
  );
}
