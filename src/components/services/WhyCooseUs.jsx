import styles from "@/assets/css/services/why-choose-us.module.css";

const features = [
  {
    icon: "fa-user-shield",
    title: "Background Verified",
    description: "Every companion is carefully verified",
  },
  {
    icon: "fa-id-badge",
    title: "Identity Verified",
    subtitle: "",
    description: "100% identity verification for your safety",
  },
  {
    icon: "fa-location-dot",
    title: "GPS Tracking",
    description: "Live tracking for complete peace of mind",
  },
  {
    icon: "fa-headset",
    title: "24×7 Support",
    description: "We are always here to help you",
  },
  {
    icon: "fa-shield-heart",
    title: "Affordable Pricing",
    description: "Quality companionship within your budget",
  },
  {
    icon: "fa-calendar-days",
    title: "Flexible Booking",
    description: "Hourly, part-time or full-day – you choose",
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>

      {/* Heading */}
      <div className={styles.heading}>
        <span className={styles.line}></span>

        <i className={`fa-solid fa-heart ${styles.heart}`}></i>

        <h2>Why Choose Us?</h2>

        <i className={`fa-solid fa-heart ${styles.heart}`}></i>

        <span className={styles.line}></span>
      </div>

      {/* Cards */}
      <div className={styles.cards}>
        {features.map((feature, index) => (
          <div className={styles.card} key={index}>

            <div className={styles.iconWrapper}>
              <i className={`fa-solid ${feature.icon}`}></i>
            </div>

            <div className={styles.content}>

              <h3>
                {feature.title}
              </h3>

              <p>{feature.description}</p>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}