"use client";

import styles from "@/assets/css/layout/mobilebottomnav.module.css";

const items = [
  {
    label: "Home",
    icon: "fa-user",
    active: true,
  },
  {
    label: "Bookings",
    icon: "fa-user",

  },
  {
    label: "Find Companion",
    icon: "fa-user",

    main: true,
  },
  {
    label: "Messages",
    icon: "fa-user",

  },
  {
    label: "Profile",
    icon: "fa-user",
  },
];

export default function MobileBottomNav() {
  return (
    <nav className={styles.bottomNav}>

      {items.map((item) => {

        return (
          <button
            key={item.label}
            className={`
              ${styles.item}
              ${item.active ? styles.active : ""}
              ${item.main ? styles.mainItem : ""}
            `}
          >

            <span className={styles.icon}>
                <i className={`fas ${item.icon}`}></i>
            </span>

            <span className={styles.label}>
              {item.label}
            </span>

          </button>
        );

      })}

    </nav>
  );
}