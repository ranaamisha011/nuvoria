"use client";

import styles from "@/assets/css/services/hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>

      <div className={styles.left}>

        <span className={styles.badge}>
          OUR SERVICES
        </span>

        <p>
          From everyday errands to unforgettable experiences,
          book trusted companions for shopping, movies,
          travel, games and compassionate senior care.
        </p>

      </div>

      <div className={styles.right}>

        <img
          src="/images/service-banner2.png"
          alt="Companion"
        />

      </div>

    </section>
  );
}