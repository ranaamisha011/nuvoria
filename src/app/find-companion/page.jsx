import Navbar from "@/components/layout/Navbar";
// import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import SearchSummary from "@/components/book-companion/SearchSummary";
import FilterSidebar from "@/components/book-companion/FilterSidebar";
import CompanionList from "@/components/book-companion/CompanionList";
import TrustBar from "@/components/book-companion/TrustBar";
import Footer from "@/components/layout/Footer";

import styles from "./page.module.css";
import FindCompanionResults from "@/components/book-companion/FindCompanionResults";

export default function FindCompanionPage() {
  return (
    <>
      <Navbar />

      <main className={styles.page}>

        {/* Header */}

        <section className={styles.heroHeader}>

          <div className={styles.headingRow}>

            <div>
              <h1>
                Find Companions
              </h1>

              <p>
                Companionship that fits your needs.
              </p>
            </div>

            <div className={styles.verifiedBox}>

              <div className={styles.verifiedIcon}>
                <i className="fas fa-shield-alt"></i>
              </div>

              <div>
                <span>
                  All companions are
                </span>

                <strong>
                  Verified & Background Checked
                </strong>
              </div>

            </div>

          </div>

        </section>

        {/* Search */}

        {/* <section className={styles.searchSection}>
          <SearchSummary />
        </section> */}

        {/* Main Results */}

        <FindCompanionResults />

        {/* Trust */}

        <section className={styles.trustSection}>
          <TrustBar />
        </section>

      </main>

      <Footer />
    </>
  );
}