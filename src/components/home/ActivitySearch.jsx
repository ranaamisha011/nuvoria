"use client";

import styles from "@/assets/css/home/activitysearch.module.css";

const activities = [
  {
    name: "Coffee",
    icon: "fa-mug-hot",
    className: "coffee",
  },
  {
    name: "Movies",
    icon: "fa-film",
    className: "movies",
  },
  {
    name: "Shopping",
    icon: "fa-shopping-bag",
    className: "shopping",
  },
  {
    name: "Gaming",
    icon: "fa-dice",
    className: "gaming",
  },
  {
    name: "Walks",
    icon: "fa-person-walking",
    className: "walks",
  },
  {
    name: "More",
    icon: "fa-ellipsis",
    className: "more",
  },
];

export default function ActivitySearch() {
  return (
    <section
      id="find-companion"
      className={styles.searchSection}
    >
      <div className={styles.searchCard}>
        <div className={styles.activitySection}>
          <div className={styles.activityHeader}>
            What do you need a companion for?
          </div>
          <div className={styles.activityRow}>

            {activities.map((activity) => {

              return (
                <button
                  key={activity.name}
                  className={styles.activity}
                >

                  <span
                    className={`${styles.activityIcon} ${
                      styles[activity.className]
                    }`}
                  >
                      <i className={`fas ${activity.icon}`}></i>
                  </span>

                  <span>
                    {activity.name}
                  </span>

                </button>
              );

            })}

          </div>
        </div>
        <div className={styles.bookingForm}>

          <div className={styles.formGroup}>
            <label>
              I need a companion for
            </label>

            <select>
              <option>Select activity</option>
              <option>Coffee</option>
              <option>Movies</option>
              <option>Shopping</option>
              <option>Gaming</option>
              <option>Walks</option>
              <option>Events</option>
              <option>Travel</option>
            </select>
          </div>


          <div className={styles.formGroup}>
            <label>Date</label>

            <div className={styles.inputWrapper}>
              <input
                type="date"
              />

            </div>
          </div>


          <div className={styles.formGroup}>
            <label>Location</label>

            <div className={styles.inputWrapper}>
              <select>
                <option>Select Location</option>
                <option>Center Delhi</option>
                <option>South Delhi</option>
                <option>Sout West Delhi</option>
                <option>South East Delhi</option>
                <option>North Delhi</option>
              </select>
            </div>
          </div>
          <button className={styles.searchButton}>
            Find Companions
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
}