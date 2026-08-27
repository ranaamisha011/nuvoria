import React from "react";
import styles from "@/assets/css/services/seniorcare.module.css";
import Image from "next/image";

const services = [
  {
    icon: "/images/senior-care/doctor.png",
    title: "Doctor Visit Assitance",
    text: "Safe and trusted travels to your destination."
  },
  {
    icon: "/images/senior-care/doctor.png",
    title: "Pickup & Drop",
    text: "Safe and trusted travels to your destination."
  },
  {
    icon: "/images/senior-care/doctor.png",
    title: "Friendly Companion",
    text: "Companions for conversations, walks and more."
  },
  {
    icon: "/images/senior-care/doctor.png",
    title: "Emergency Help",
    text: "Quick assistance whenever support is needed."
  }
];

const SeniorCare = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.leftSection}>

        <span className={styles.badge}>
          ❤️ Senior Care Assistance
        </span>

        <h1 className={styles.heading}>
          Caring for their needs,
          <span> every single day.</span>
        </h1>

        <p className={styles.description}>
          From doctor visits to daily essentials, our compassionate
          companions ensure seniors receive reliable support,
          comfort and care whenever they need it.
        </p>

        <div className={styles.serviceGrid}>
          {services.map((service, index) => (
            <div
              className={styles.card}
              key={index}
            >
              <div className={styles.iconBox}>
                <Image
                  src={service.icon}
                  alt={service.title}
                  fill
                />
              </div>

              <h4>{service.title}</h4>

              <p>{service.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.buttonGroup}>
          <button className={styles.primaryBtn}>
            Book Senior Care
          </button>

          <button className={styles.secondaryBtn}>
            Learn More
          </button>
        </div>

      </div>

      <div className={styles.rightSection}>
        <div className={styles.imageCircle}></div>

        <Image
          src="/images/senior-care/senior-care.png"
          className={styles.heroImage}
          alt="Senior Care"
           fill
        />
      </div>
    </section>
  );
};

export default SeniorCare;