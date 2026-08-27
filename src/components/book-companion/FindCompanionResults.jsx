"use client";

import { useMemo, useState } from "react";

import FilterSidebar from "./FilterSidebar";
import CompanionList from "./CompanionList";

import { companions } from "../data/companions";

import styles from "@/assets/css/book-companion/FindCompanionResults.module.css";

const DEFAULT_FILTERS = {
  services: [],
  gender: "all",
  language: "all",
  minRating: 0,
  maxPrice: 2000
};

export default function FindCompanionResults() {

  const [filters, setFilters] =
    useState(DEFAULT_FILTERS);

  const [sortBy, setSortBy] =
    useState("recommended");

  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 9;

  /*
   * FILTER
   */

  const filteredCompanions = useMemo(() => {

    let result = [...companions];

    // Service
    if (filters.services.length > 0) {

      result = result.filter((companion) =>
        filters.services.includes(
          companion.serviceKey
        )
      );

    }

    // Gender
    if (filters.gender !== "all") {

      result = result.filter(
        (companion) =>
          companion.gender === filters.gender
      );

    }

    // Language
    if (filters.language !== "all") {

      result = result.filter((companion) =>
        companion.languages.includes(
          filters.language
        )
      );

    }

    // Rating
    result = result.filter(
      (companion) =>
        companion.rating >= filters.minRating
    );

    // Price
    result = result.filter(
      (companion) =>
        companion.price <= filters.maxPrice
    );

    /*
     * SORT
     */

    switch (sortBy) {

      case "rating-high":
        result.sort(
          (a, b) => b.rating - a.rating
        );
        break;

      case "price-low":
        result.sort(
          (a, b) => a.price - b.price
        );
        break;

      case "price-high":
        result.sort(
          (a, b) => b.price - a.price
        );
        break;

      case "distance":
        result.sort(
          (a, b) => a.distance - b.distance
        );
        break;

      default:
        // Recommended
        result.sort(
          (a, b) => {
            if (a.verified !== b.verified) {
              return a.verified ? -1 : 1;
            }

            return b.rating - a.rating;
          }
        );

    }

    return result;

  }, [filters, sortBy]);


  /*
   * PAGINATION
   */

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredCompanions.length /
        itemsPerPage
    )
  );

  const safePage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safePage - 1) * itemsPerPage;

  const paginatedCompanions =
    filteredCompanions.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  /*
   * FILTER UPDATE
   */

  const updateFilters = (newFilters) => {

    setFilters(newFilters);

    // Always go back to page 1
    setCurrentPage(1);

  };


  /*
   * SORT UPDATE
   */

  const handleSort = (value) => {

    setSortBy(value);

    // Reset pagination
    setCurrentPage(1);

  };


  /*
   * CLEAR FILTERS
   */

  const clearFilters = () => {

    setFilters(DEFAULT_FILTERS);

    setCurrentPage(1);

  };


  /*
   * PAGE CHANGE
   */

  const changePage = (page) => {

    if (
      page >= 1 &&
      page <= totalPages
    ) {
      setCurrentPage(page);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }

  };


  return (
    <section className={styles.results}>

      <FilterSidebar
        filters={filters}
        onFilterChange={updateFilters}
        onClear={clearFilters}
      />

      <CompanionList
        companions={paginatedCompanions}
        totalResults={
          filteredCompanions.length
        }
        sortBy={sortBy}
        onSort={handleSort}
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={changePage}
      />

    </section>
  );
}