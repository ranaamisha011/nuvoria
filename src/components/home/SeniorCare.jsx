import styles from "@/assets/css/home/seniorcare.module.css";

const services = [
  "Bank visits & daily errands",
  "Hospital & doctor visits",
  "Park walks & exercise",
  "Technology help & conversations",
];

export default function SeniorCare() {
  return (
    <div className={styles.card}>

      <div className={styles.content}>

        <span className={styles.label}>
          SENIOR CARE
        </span>

        <h2>
          Care that goes
          <br />
          beyond assistance.
        </h2>

        <p>
          Trusted companionship and everyday
          support for your loved ones.
        </p>


        <ul>
          {services.map((service) => (
            <li key={service}>
              <i className="fa-solid fa-circle-check"></i>
              {service}
            </li>
          ))}
        </ul>


        <button>
          Explore Senior Services
          <i className="fas fa-arrow-right"></i>
        </button>

      </div>

    </div>
  );
}