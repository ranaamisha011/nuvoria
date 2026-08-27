import styles from "@/assets/css/services/more-than-service.module.css";

const photos = [
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=85",

  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=700&q=85",

  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=85",
];

export default function MoreThanService() {
  return (
    <section className={styles.section}>
        <div className={styles.content}>

          <span>
            WE'RE MORE THAN JUST A SERVICE
          </span>

          <h2>
            We build meaningful
            connections and bring
            comfort, care and
            companionship to your life.
          </h2>

          <button>
            Learn More
          </button>

        </div>


        <div className={styles.photos}>

          {photos.map((photo, index) => (
            <div
              key={photo}
              className={`${styles.photo} ${
                styles[`photo${index + 1}`]
              }`}
            >
              <img
                src={photo}
                alt="Companionship"
              />
            </div>
          ))}

        </div>
    </section>
  );
}