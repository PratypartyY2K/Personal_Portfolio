"use client";

import { useState } from "react";
import styles from "./portfolio-redesign.module.css";

export function HolocronPreview() {
  const [removed, setRemoved] = useState(false);

  return (
    <section className={styles.holocron} aria-labelledby="holocron-preview-title">
      <h2 id="holocron-preview-title">What if the signal never arrives?</h2>
      <p>In this example, a signal lets a crew find a way station and deliver supplies. Remove the signal to see which events depend on it.</p>
      <ol className={styles.eventChain} aria-label="Events in dependency order">
        <li data-state={removed ? "removed" : undefined}>
          <strong>Beacon sends a signal</strong>
          <span>{removed ? "Removed" : "Active"}</span>
        </li>
        <li data-state={removed ? "blocked" : undefined}>
          <strong>Crew locates the station</strong>
          <span>{removed ? "Blocked" : "Active"}</span>
        </li>
        <li data-state={removed ? "blocked" : undefined}>
          <strong>Supplies reach the station</strong>
          <span>{removed ? "Blocked" : "Active"}</span>
        </li>
      </ol>
      <div className={styles.actions}>
        <button className={styles.primary} type="button" onClick={() => setRemoved(!removed)}>
          {removed ? "Restore the signal" : "Remove the signal"}
        </button>
        <p role="status">{removed ? "Two downstream events are blocked." : "All three events are active."}</p>
      </div>
    </section>
  );
}
