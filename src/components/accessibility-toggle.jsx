"use client";

import { useState, useSyncExternalStore } from "react";

const preferenceKey = "kuttingtrim-accessibility";

function readPreference() {
  try {
    return localStorage.getItem(preferenceKey) === "on";
  } catch {
    return false;
  }
}

// Listen for changes in this tab and other tabs on the same site.
function subscribe(onChange) {
  window.addEventListener(preferenceKey, onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener(preferenceKey, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export default function AccessibilityToggle() {
  const saved = useSyncExternalStore(subscribe, readPreference, () => false);
  const [temporaryChoice, setTemporaryChoice] = useState(null);
  const enabled = temporaryChoice ?? saved;

  function toggleAccessibility() {
    try {
      if (enabled) {
        localStorage.removeItem(preferenceKey);
      } else {
        localStorage.setItem(preferenceKey, "on");
      }
      setTemporaryChoice(null);
      window.dispatchEvent(new Event(preferenceKey));
    } catch {
      // The button still works on this page if the browser blocks storage.
      setTemporaryChoice(!enabled);
    }
  }

  return (
    <button
      id="accessibility-toggle"
      type="button"
      aria-label="Accessibility mode"
      aria-pressed={enabled}
      aria-describedby="accessibility-description"
      title={enabled ? "Turn off accessibility mode" : "Turn on accessibility mode"}
      onClick={toggleAccessibility}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="4" r="2.4" />
        <path d="M3.6 7.2Q12 10 20.4 7.2a1.2 1.2 0 0 1 .8 2.3L15 11.1q-1 .3-.8 1.5l.3 2.1 2.3 6a1.3 1.3 0 0 1-2.4 1l-2.4-5.4-2.4 5.4a1.3 1.3 0 0 1-2.4-1l2.3-6 .3-2.1q.2-1.2-.8-1.5L2.8 9.5a1.2 1.2 0 0 1 .8-2.3Z" />
      </svg>
      <span id="accessibility-description" hidden>
        Larger text, stronger contrast, a full-color map, underlined links
        and reduced motion on this page.
      </span>
    </button>
  );
}
