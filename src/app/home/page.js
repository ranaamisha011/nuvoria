import styles from "@/assets/css/home/homepage.module.css";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import MoreThanService from "@/components/home/MoreThanService";
import ActivitySearch from "@/components/home/ActivitySearch";
import SeniorCare from "@/components/home/SeniorCare";
import HowItWorks from "@/components/home/HowItWorks";
import Stats from "@/components/home/Stats";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import SafetyStandard from "@/components/home/SafetyStandard";

export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <ActivitySearch />

      <div className={styles.seperatesection}>
        <MoreThanService />
        <SeniorCare />
      </div>

      <div className={styles.safetyAndStep}>
        <div>
          <HowItWorks />
          <Stats />
        </div>
        <div>
          <SafetyStandard/>
        </div>
      </div>
      <MobileBottomNav />

    </main>
  );
}