import styles from "@/assets/css/book-companion/companioncard.module.css";

export default function CompanionCard({
  companion
}) {

  console.log(companion.languages);
  
  return (
    <article className={styles.card}>

      {/* Image */}
      <div className={styles.metaDataSection}>
        <div className={styles.imageWrapper}>
          <img
            src={companion.image}
            alt={companion.name}
          />
        </div>

        {/* Details */}

        <div className={styles.details}>
          <div className={styles.nameRow}>
            <h3>
              {companion.name}
            </h3>

            {companion.verified && (
              <i
                className="fas fa-check-circle"
                title="Verified"
              ></i>
            )}

          </div>

          {/* Rating */}

          <div className={styles.rating}>

            <i className="fas fa-star"></i>

            <strong>
              {companion.rating}
            </strong>

            <span>
              ({companion.reviews} reviews)
            </span>

          </div>

          {/* Service */}

          <div className={styles.metaRow}>

            <span>
              <i className="fas fa-mug-hot"></i>
              {companion.service}
            </span>

            <span>
              <i className="fas fa-language"></i>
              {companion.languages?.join(", ") || "Not specified"}
            </span>

          </div>

        </div>
      </div>
      <div className={styles.priceSection}>

            <div className={styles.price}>
              ₹{companion.price} / hour
            </div>

            <button className={styles.profileButton}>
              Book
            </button>
      </div>


    </article>
  );
}