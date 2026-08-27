import styles from "@/assets/css/services/servicecard.module.css";

export default function ServiceCard({
  title,
  description,
  image,
  icon,
  color,
  background
}) {
  return (
    <div className={styles.card}>

      <div
        className={styles.image}
        style={{
          backgroundImage: `url(${image})`,
        }}
      />

      <div
        className={styles.icon}
        style={{
          background: color,
        }}
      >
        <i className={`fa-solid ${icon}`}></i>
      </div>

      <div className={styles.body} style={{
          background: background,
        }}>

        <h3>{title}</h3>

        <p>{description}</p>

        <button>

          Book Now

          <i className="fa-solid fa-arrow-right"></i>

        </button>

      </div>

    </div>
  );
}