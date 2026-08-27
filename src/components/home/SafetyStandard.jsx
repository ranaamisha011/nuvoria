import styles from "@/assets/css/home/safetystandards.module.css";

const safetyItems = [
  {
    icon: "fa-shield-heart",
    title: "Verified",
    subtitle: "Profiles",
  },
  {
    icon: "fa-file-shield",
    title: "Background",
    subtitle: "Checks",
  },
  {
    icon: "fa-credit-card",
    title: "Secure",
    subtitle: "Payments",
  },
  {
    icon: "fa-headset",
    title: "24/7 Customer",
    subtitle: "Support",
  },
];

export default function SafetyStandard() {
  return (
    <section className={styles.safetyCard}>

      <h2>Your Safety Comes First</h2>

      <div className={styles.items}>
        {safetyItems.map((item, index) => (
          <div className={styles.item} key={index}>

            <div className={styles.iconCircle}>
              <i className={`fa-solid ${item.icon}`}></i>
            </div>

            <div className={styles.itemText}>
              <span>{item.title}</span>
              <span>{item.subtitle}</span>
            </div>

          </div>
        ))}
      </div>

      <button className={styles.button}>
        <span>Learn About Our Safety Standards</span>

        <i className="fa-solid fa-arrow-right"></i>
      </button>

    </section>
  );
}