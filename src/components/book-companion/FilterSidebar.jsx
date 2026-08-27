"use client";

import { useState } from "react";

import styles from "@/assets/css/book-companion/filtersidebar.module.css";

const services = [
  {
    key: "coffee",
    label: "Coffee & Conversations"
  },
  {
    key: "movies",
    label: "Movies & Outings"
  },
  {
    key: "shopping",
    label: "Shopping Buddy"
  },
  {
    key: "fitness",
    label: "Fitness & Walks"
  },
  {
    key: "work",
    label: "Work & Study Support"
  },
  {
    key: "senior",
    label: "Senior Care Companion"
  }
];

export default function FilterSidebar({
  filters,
  onFilterChange,
  onClear
}) {

  const [serviceOpen, setServiceOpen] =
    useState(true);

  const update = (changes) => {

    onFilterChange({
      ...filters,
      ...changes
    });

  };


  /*
   * SERVICE
   */

  const toggleService = (service) => {

    const exists =
      filters.services.includes(service);

    const newServices = exists
      ? filters.services.filter(
          (item) => item !== service
        )
      : [
          ...filters.services,
          service
        ];

    update({
      services: newServices
    });

  };


  return (
    <aside className={styles.sidebar}>

      <div className={styles.filterHeader}>

        <h3>
          Filters
        </h3>

        <button
          onClick={onClear}
        >
          Clear All
        </button>

      </div>


      {/* SERVICES */}

      <div className={styles.section}>

        <button
          className={styles.sectionTitle}
          onClick={() =>
            setServiceOpen(
              !serviceOpen
            )
          }
        >

          <span>
            Service
          </span>

          <i
            className={
              serviceOpen
                ? "fas fa-chevron-up"
                : "fas fa-chevron-down"
            }
          />

        </button>


        {serviceOpen && (

          <div className={styles.options}>

            {services.map(
              (service) => (

                <label
                  key={service.key}
                >

                  <input
                    type="checkbox"
                    checked={filters.services.includes(
                      service.key
                    )}
                    onChange={() =>
                      toggleService(
                        service.key
                      )
                    }
                  />

                  <span>
                    {service.label}
                  </span>

                </label>

              )
            )}

          </div>

        )}

      </div>


      {/* GENDER */}

      <div className={styles.section}>

        <label className={styles.label}>
          Gender Preference
        </label>

        <div className={styles.radioGroup}>

          <label>
            <input
              type="radio"
              name="gender"
              checked={
                filters.gender === "all"
              }
              onChange={() =>
                update({
                  gender: "all"
                })
              }
            />

            No Preference
          </label>


          <label>
            <input
              type="radio"
              name="gender"
              checked={
                filters.gender === "Female"
              }
              onChange={() =>
                update({
                  gender: "Female"
                })
              }
            />

            Female
          </label>


          <label>
            <input
              type="radio"
              name="gender"
              checked={
                filters.gender === "Male"
              }
              onChange={() =>
                update({
                  gender: "Male"
                })
              }
            />

            Male
          </label>

        </div>

      </div>


      {/* LANGUAGE */}

      <div className={styles.section}>

        <label className={styles.label}>
          Language
        </label>

        <select
          className={styles.select}
          value={filters.language}
          onChange={(e) =>
            update({
              language:
                e.target.value
            })
          }
        >

          <option value="all">
            Any Language
          </option>

          <option value="English">
            English
          </option>

          <option value="Hindi">
            Hindi
          </option>

          <option value="Punjabi">
            Punjabi
          </option>

        </select>

      </div>


      {/* RATING */}

      <div className={styles.section}>

        <label className={styles.label}>
          Minimum Rating
        </label>

        <select
          className={styles.select}
          value={filters.minRating}
          onChange={(e) =>
            update({
              minRating:
                Number(
                  e.target.value
                )
            })
          }
        >

          <option value="0">
            Any Rating
          </option>

          <option value="4">
            4.0+ ⭐
          </option>

          <option value="4.5">
            4.5+ ⭐
          </option>

          <option value="4.8">
            4.8+ ⭐
          </option>

        </select>

      </div>


      {/* PRICE */}

      <div className={styles.section}>

        <label className={styles.label}>
          Maximum Price / Hour
        </label>

        <input
          className={styles.priceRange}
          type="range"
          min="200"
          max="2000"
          step="50"
          value={filters.maxPrice}
          onChange={(e) =>
            update({
              maxPrice:
                Number(
                  e.target.value
                )
            })
          }
        />

        <div className={styles.priceValues}>

          <span>
            ₹200
          </span>

          <strong>
            ₹{filters.maxPrice}
          </strong>

        </div>

      </div>


      {/* CLEAR */}

      <button
        className={styles.clearButton}
        onClick={onClear}
      >
        Clear Filters
      </button>

    </aside>
  );
}