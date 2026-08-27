import styles from "@/assets/css/home/servicescard.module.css";

export default function ServiceCard({
  title,
  description,
  button,
  image,
  theme,
}) {
  return (
    <div className={`${styles.card} ${styles[theme]} `} style={{
    backgroundImage: `url(${image})`,
  }}>
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h2>{title}</h2>

        <p>{description}</p>

        <button>
          {button}
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
}