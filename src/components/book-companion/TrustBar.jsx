import styles from "@/assets/css/book-companion/trustBar.module.css";

const items = [
  {
    icon: "fa-shield-alt",
    title: "Verified Companions",
    text: "Background checked for your safety.",
    color: "green"
  },
  {
    icon: "fa-lock",
    title: "Secure Payments",
    text: "Your payments are safe and encrypted.",
    color: "blue"
  },
  {
    icon: "fa-shield-alt",
    title: "Privacy First",
    text: "Your data is never shared with anyone.",
    color: "purple"
  },
  {
    icon: "fa-headset",
    title: "24/7 Support",
    text: "We're here to help you, anytime.",
    color: "orange"
  }
];

export default function TrustBar() {
  return (
    <section className={styles.wrapper}>

      {items.map((item) => (
        <div
          className={styles.item}
          key={item.title}
        >

          <div
            className={`${styles.icon} ${styles[item.color]}`}
          >
            <i className={`fas ${item.icon}`}></i>
          </div>

          <div>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>

        </div>
      ))}

    </section>
  );
}