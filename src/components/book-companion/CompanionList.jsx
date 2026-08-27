"use client";

import CompanionCard from "./CompanionCard";

import styles from "@/assets/css/book-companion/companionlist.module.css";

export default function CompanionList({
  companions,
  totalResults,
  sortBy,
  onSort,
  currentPage,
  totalPages,
  onPageChange
}) {

  return (
    <div className={styles.container}>

      {/* HEADER */}

      <div className={styles.header}>

        <h3>
          {totalResults}{" "}
          {totalResults === 1
            ? "companion"
            : "companions"}{" "}
          found
        </h3>


        <div className={styles.sort}>

          <span>
            Sort by:
          </span>

          <select
            value={sortBy}
            onChange={(e) =>
              onSort(e.target.value)
            }
          >

            <option value="recommended">
              Recommended
            </option>

            <option value="rating-high">
              Highest Rated
            </option>

            <option value="price-low">
              Price: Low to High
            </option>

            <option value="price-high">
              Price: High to Low
            </option>

            <option value="distance">
              Nearest First
            </option>

          </select>

        </div>

      </div>


      {/* CARDS */}

      {companions.length > 0 ? (

        <div className={styles.cards}>

          {companions.map(
            (companion) => (

              <CompanionCard
                key={companion.id}
                companion={companion}
              />

            )
          )}

        </div>

      ) : (

        <div className={styles.empty}>

          <div className={styles.emptyIcon}>
            <i className="fas fa-search"></i>
          </div>

          <h3>
            No companions found
          </h3>

          <p>
            Try changing your filters
            or search preferences.
          </p>

        </div>

      )}


      {/* PAGINATION */}

      {totalPages > 1 && (

        <div className={styles.pagination}>

          {/* Previous */}

          <button
            disabled={currentPage === 1}
            onClick={() =>
              onPageChange(
                currentPage - 1
              )
            }
          >
            <i className="fas fa-chevron-left"></i>
          </button>


          {/* Pages */}

          {Array.from(
            {
              length: totalPages
            },
            (_, index) =>
              index + 1
          ).map((page) => (

            <button
              key={page}
              className={
                page === currentPage
                  ? styles.active
                  : ""
              }
              onClick={() =>
                onPageChange(page)
              }
            >
              {page}
            </button>

          ))}


          {/* Next */}

          <button
            disabled={
              currentPage === totalPages
            }
            onClick={() =>
              onPageChange(
                currentPage + 1
              )
            }
          >
            <i className="fas fa-chevron-right"></i>
          </button>

        </div>

      )}

    </div>
  );
}