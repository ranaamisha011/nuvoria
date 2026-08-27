"use client";

import { useState } from "react";
import styles from "@/assets/css/services/categorytab.module.css";

const categories = [
  {
    title: "Shopping",
    icon: "fa-bag-shopping",
  },
  {
    title: "Mall",
    icon: "fa-store",
  },
  {
    title: "Movies",
    icon: "fa-film",
  },
  {
    title: "Activities & Games",
    icon: "fa-gamepad",
  },
  {
    title: "Senior Care",
    icon: "fa-heart",
  },
];

export default function CategoryTabs() {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.section}>

      <div className={styles.title}>

        <span></span>

        <h2>Explore by Category</h2>

        <span></span>

      </div>

      <div className={styles.tabs}>

        {categories.map((item, index) => (

          <button
            key={index}
            onClick={() => setActive(index)}
            className={`${styles.tab} ${
              active === index ? styles.active : ""
            }`}
          >

            <div className={styles.icon}>

              <i className={`fa-solid ${item.icon}`}></i>

            </div>

            <span>{item.title}</span>

          </button>

        ))}

      </div>

    </section>
  );
}