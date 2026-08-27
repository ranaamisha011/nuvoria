import ServiceCard from "./ServiceCard";
import styles from "@/assets/css/home/servicescard.module.css";

const cards = [
  {
    title: (
      <>
        Senior Care
        <br />
        with <span>Heart</span>
        <br />
        and <span>Trust</span>
      </>
    ),
    description:
      "Compassionate companions for your loved ones.",
    button: "Learn More",
    image: "/images/senior-service.png",
    theme: "orange",
  },
  {
    title: (
      <>
        Fun Together,
        <br />
        <span>Memories Forever</span>
      </>
    ),
    description:
      "Explore new places with trusted companions.",
    button: "Explore Now",
    image: "/images/game-service.png",
    theme: "blue",
  },
  {
    title: (
      <>
        Movie Nights
        <br />
        Are Better
        <br />
        <span>Together</span>
      </>
    ),
    description:
      "Catch the latest movies with great company.",
    button: "Book Now",
    image: "/images/movie-service.png",
    theme: "purple",
  },
];

export default function Services() {
  return (
    <div>
        <div className={styles.heading}>
            <h2>Services</h2>
            <a href="#">View All</a>
        </div>
    
        <section className={styles.wrapper}>
        {cards.map((item, index) => (
            <ServiceCard key={index} {...item} />
        ))}
        </section>
    </div>
  );
}