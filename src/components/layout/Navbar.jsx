"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "@/assets/css/layout/navbar.module.css";


export default function Navbar() {

  const pathname = usePathname();

  return (
    <header className={styles.navbar}>

      <div className={styles.navInner}>

        {/* Logo */}

        <Link
          href="/"
          className={styles.logo}
        >

          <div className={styles.logoIcon}>
            <i className="fas fa-user-friends"></i>
          </div>

          <div className={styles.logoText}>

            <strong>
              Nuvoria
            </strong>

            <span>
              Companionship. Anytime.
            </span>

          </div>

        </Link>


        {/* Navigation */}

        <nav className={styles.navLinks}>

          <Link
            href="/"
            className={
              pathname === "/"
                ? styles.active
                : ""
            }
          >
            Home
          </Link>

          <Link
            href="/find-companion"
            className={
              pathname === "/find-companion"
                ? styles.active
                : ""
            }
          >
            Find a Companion
          </Link>

          <Link
            href="/senior-care"
            className={
              pathname === "/senior-care"
                ? styles.active
                : ""
            }
          >
            Senior Care
          </Link>

          <Link
            href="/how-it-works"
            className={
              pathname === "/how-it-works"
                ? styles.active
                : ""
            }
          >
            How It Works
          </Link>

          <Link
            href="/safety"
            className={
              pathname === "/safety"
                ? styles.active
                : ""
            }
          >
            Safety & Trust
          </Link>

          <Link
            href="/about"
            className={
              pathname === "/about"
                ? styles.active
                : ""
            }
          >
            About Us
          </Link>

        </nav>


        {/* Right Actions */}

        <div className={styles.actions}>

          <button
            className={styles.language}
          >
            <i className="fas fa-globe"></i>
            <span>EN</span>
            <i className="fas fa-chevron-down"></i>
          </button>


          {/* LOGIN */}

          <Link
            href="/login"
            className={styles.loginButton}
          >
            Login
          </Link>


          {/* SIGN UP */}

          <Link
            href="/signup"
            className={styles.signupButton}
          >
            Sign Up
          </Link>

        </div>

      </div>

    </header>
  );
}