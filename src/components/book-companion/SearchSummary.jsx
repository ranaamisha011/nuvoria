"use client";

import styles from "@/assets/css/book-companion/searchSummary.module.css";

export default function SearchSummary() {
  return (
    <div className={styles.wrapper}>

      <div className={styles.item}>
        <span>Service</span>

        <div className={styles.value}>
          <div className={styles.icon}>
            <i className="fas fa-coffee"></i>
          </div>

          <strong>Coffee & Conversations</strong>
        </div>
      </div>

      <div className={styles.item}>
        <span>Date</span>

        <div className={styles.value}>
          <strong>12 May 2026</strong>

          <i className="fas fa-calendar-alt"></i>
        </div>
      </div>

      <div className={styles.item}>
        <span>Time</span>

        <div className={styles.value}>
          <strong>5:00 PM</strong>

          <i className="fas fa-clock"></i>
        </div>
      </div>

      <div className={styles.item}>
        <span>Location</span>

        <div className={styles.value}>
          <strong>Connaught Place, Delhi</strong>

          <i className="fas fa-map-marker-alt"></i>
        </div>
      </div>

      <button className={styles.editButton}>
        <i className="fas fa-pen"></i>
        Edit Search
      </button>

    </div>
  );
}