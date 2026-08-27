import Image from "next/image";
import styles from "@/assets/css/home/stats.module.css";

const stats = [
  {
    icon: "fa-users",
    value: "10,000+",
    label: "Happy Users",
  },
  {
    icon: "fa-users",
    value: "2,000+",
    label: "Verified Companions",
  },
  {
    icon: "fa-location-dot",
    value: "50+",
    label: "Cities Covered",
  },
  {
    icon: "fa-star",
    value: "4.8/5",
    label: "Average Rating",
  },
];

export default function Stats() {
  return (
    <section className={styles.section}>

      {stats.map((stat) => {

        return (
          <div
            className={styles.stat}
            key={stat.label}
          >

            <div className={styles.icon}>
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>

            <div>
              <strong>
                {stat.value}
              </strong>

              <span>
                {stat.label}
              </span>
            </div>

          </div>
        );

      })}

    </section>
  );
}