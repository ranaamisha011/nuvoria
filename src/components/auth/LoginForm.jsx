"use client";

import { useState } from "react";
import Link from "next/link";

import styles from "@/assets/css/auth/loginform.module.css";

export default function LoginForm() {

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {

    const { name, value, type, checked } =
      e.target;

    setFormData((prev) => ({
      ...prev,

      [name]:
        type === "checkbox"
          ? checked
          : value
    }));

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    /*
     * API WILL COME HERE
     *
     * Example:
     *
     * await fetch("/api/auth/login", {
     *   method: "POST",
     *   body: JSON.stringify(formData)
     * });
     */

    console.log(
      "Login Data:",
      formData
    );

    setTimeout(() => {

      setLoading(false);

      alert(
        "Login API is not connected yet."
      );

    }, 1000);

  };


  return (
    <div className={styles.page}>

      <div className={styles.backgroundShape}></div>


      <div className={styles.container}>

        {/* LEFT */}

        <div className={styles.left}>

          <Link
            href="/"
            className={styles.logo}
          >

            <div className={styles.logoIcon}>
              <i className="fas fa-user-friends"></i>
            </div>

            <div>
              <strong>
                Nuvoria
              </strong>

              <span>
                Companionship. Anytime.
              </span>
            </div>

          </Link>


          <div className={styles.leftContent}>

            <span className={styles.eyebrow}>
              WELCOME BACK
            </span>

            <h1>
              Never feel
              <br />
              <span>alone.</span>
            </h1>

            <p>
              Your trusted space to find
              meaningful companionship,
              support and connection.
            </p>


            <div className={styles.features}>

              <div>
                <i className="fas fa-shield-alt"></i>
                <span>
                  Verified companions
                </span>
              </div>

              <div>
                <i className="fas fa-heart"></i>
                <span>
                  Safe & meaningful connections
                </span>
              </div>

              <div>
                <i className="fas fa-headset"></i>
                <span>
                  Support when you need it
                </span>
              </div>

            </div>

          </div>

        </div>


        {/* RIGHT */}

        <div className={styles.right}>

          <div className={styles.formCard}>

            <div className={styles.formHeader}>

              <p>
                Login to continue to Nuvoria
              </p>

            </div>


            <form
              onSubmit={handleSubmit}
            >

              {/* EMAIL */}

              <div className={styles.field}>

                <label>
                  Email address
                </label>

                <div className={styles.inputWrap}>

                  <i className="fas fa-envelope"></i>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              {/* PASSWORD */}

              <div className={styles.field}>

                <div className={styles.labelRow}>

                  <label>
                    Password
                  </label>

                  <Link href="/forgot-password">
                    Forgot password?
                  </Link>

                </div>


                <div className={styles.inputWrap}>

                  <i className="fas fa-lock"></i>

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    placeholder="Enter your password"
                    value={
                      formData.password
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                  <button
                    type="button"
                    className={
                      styles.passwordButton
                    }
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                  >

                    <i
                      className={
                        showPassword
                          ? "fas fa-eye-slash"
                          : "fas fa-eye"
                      }
                    ></i>

                  </button>

                </div>

              </div>


              {/* REMEMBER */}

              <div className={styles.remember}>

                <label>

                  <input
                    type="checkbox"
                    name="remember"
                    checked={
                      formData.remember
                    }
                    onChange={
                      handleChange
                    }
                  />

                  <span>
                    Remember me
                  </span>

                </label>

              </div>


              {/* SUBMIT */}

              <button
                type="submit"
                className={
                  styles.loginSubmit
                }
                disabled={loading}
              >

                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Logging in...
                  </>
                ) : (
                  <>
                    Login
                    <i className="fas fa-arrow-right"></i>
                  </>
                )}

              </button>

            </form>


            {/* DIVIDER */}

            <div className={styles.divider}>
              <span>
                or continue with
              </span>
            </div>


            {/* SOCIAL */}

            <div className={styles.socialButtons}>

              <button>
                <i className="fab fa-google"></i>
                Google
              </button>

              <button>
                <i className="fas fa-mobile-alt"></i>
                Mobile
              </button>

            </div>


            {/* SIGNUP */}

            <p className={styles.signupText}>

              Don't have an account?

              <Link href="/signup">
                Sign up
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}