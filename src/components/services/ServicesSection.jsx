import styles from "@/assets/css/services/servicessection.module.css";
import ServiceCard from "./ServiceCard";

const services = [
  {
    title: "Shopping Companion",
    description:
      "Personal shopping, gift shopping or just someone to shop with.",
    image: "/images/service1.png",
    icon: "fa-bag-shopping",
    color: "#FFF5EF",
    background: "linear-gradient(180deg, #FFF4EC 0%, #FFE3C8 100%)"
  },
  {
    title: "Mall Companion",
    description:
      "Explore malls, food courts, coffee dates and more together.",
    image: "/images/service1.png",
    icon: "fa-store",
    color: "#EEF7FF",
    background: "linear-gradient(180deg, #F2F8FF 0%, #DCEEFF 100%)"

  },
  {
    title: "Movie Companion",
    description:
      "Catch the latest movies with great company and zero boredom.",
    image: "/images/service1.png",
    icon: "fa-film",
    color: "#F5F0FF",
    background: "linear-gradient(180deg, #F6F0FF 0%, #E6D8FF 100%)"

  },
  {
    title: "Activities & Games",
    description:
      "From bowling to gaming zones - play, laugh and make memories",
    image: "/images/service1.png",
    icon: "fa-gamepad",
    color: "#EEFCEF",
    background: "linear-gradient(180deg, #F2FFF2 0%, #D9F6D6 100%)"

  },
];

export default function ServicesSection() {
  return (
    <section className={styles.section}>

      <div className={styles.heading}>

        <div>
          <h2>Shopping & Lifestyle</h2>
          <p>
            Making every outing more enjoyable and memorable.
          </p>
        </div>
{/* 
        <button>
          View All
          <i className="fa-solid fa-arrow-right"></i>
        </button> */}

      </div>

      <div className={styles.grid}>
        {services.map((item, index) => (
          <ServiceCard key={index} {...item} />
        ))}
      </div>

    </section>
  );
}