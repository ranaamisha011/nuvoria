

import styles from "@/assets/css/home/hero.module.css";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className={styles.hero}
    >

      <div className={styles.heroContainer}>

        {/* ======================
            LEFT CONTENT
        ======================= */}

        <div className={styles.heroContent}>

          {/* <div className={styles.trustBadge}>
            <i className="fas fa-shield-alt"></i>
            <span>
              Trusted. Verified. Reliable.
            </span>
          </div> */}


          <h1>
            Never Do It
            <span> Alone.</span>
          </h1>


          <h2>
            Someone to go with you. Someone to help you.<br/>
            Someone you can rely on.
          </h2>


          <p>
            Find Verified companions for movies, shopping, events, coffee, gaming and more.<br/>
            Special assistance and companionship services for senior citizens.
          </p>


          <div className={styles.heroButtons}>

            <button className={styles.primaryButton}>
              Find a Companion
              <i class="fa-solid fa-arrow-right"></i>
            </button>


            <button className={styles.secondaryButton}>
              <i className="fa-solid fa-hand-holding-heart"></i>            
              Explore Senior Services
            </button>

          </div>

        </div>


        {/* ======================
            HERO IMAGE
        ======================= */}

        <div className={styles.heroVisual}>

          <div className={styles.heroImageWrapper}>

            <Image
              src="/images/hero-banner.png"
              alt="Friends enjoying time together"
              fill
            />

          </div>


          {/* Coffee card */}

          <div
            className={`${styles.floatingCard} ${styles.coffeeCard}`}
          >
            <div className={styles.iconCircle}>
              <i class="fa-solid fa-mug-hot"></i>
            </div>

            <strong>Coffee & Conversations</strong>
          </div>


          {/* Movies card */}

          <div
            className={`${styles.floatingCard} ${styles.movieCard}`}
          >
            <div className={styles.iconCircle}>
              <i class="fa-solid fa-film"></i>
            </div>

            <strong>Movies & Entertainment</strong>
          </div>


          {/* Shopping card */}

          <div
            className={`${styles.floatingCard} ${styles.shoppingCard}`}
          >
            <div className={styles.iconCircle}>
              <i class="fa-brands fa-shopify"></i>          
            </div>

            <strong>Shopping Buddies</strong>
          </div>
          <div
            className={`${styles.floatingCard} ${styles.seniorcareCard}`}
          >
            <div className={styles.iconCircle}>
              <i class="fa-solid fa-person-cane"></i>
            </div>

            <strong>Senior Citizen Assitance</strong>
          </div>

        </div>

        {/* Senior care */}


      </div>

    </section>
  );
}