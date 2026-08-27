"use client";

import { useState } from "react";
import Link from "next/link";

import styles from "@/assets/css/auth/signupform.module.css";

export default function SignupForm() {

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirm, setShowConfirm] =
    useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false
  });

  const [loading, setLoading] =
    useState(false);


  const handleChange = (e) => {

    const {
      name,
      value,
      type,
      checked
    } = e.target;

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


    if (
      formData.password !==
      formData.confirmPassword
    ) {

      alert(
        "Passwords do not match."
      );

      return;
    }


    if (!formData.agree) {

      alert(
        "Please accept the Terms & Conditions."
      );

      return;
    }


    setLoading(true);


    /*
     * API WILL COME HERE
     *
     * POST /api/auth/register
     */

    console.log(
      "Signup Data:",
      formData
    );


    setTimeout(() => {

      setLoading(false);

      alert(
        "Signup API is not connected yet."
      );

    }, 1000);

  };


  return (
    <div className={styles.page}>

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
              JOIN NUVORIA
            </span>

            <h1>
              Find your
              <br />
              <span>connection.</span>
            </h1>

            <p>
              Create your account and
              discover trusted companions
              for everyday moments,
              activities and support.
            </p>


            <div className={styles.benefits}>

              <div>

                <span className={styles.icon}>
                  <i className="fas fa-users"></i>
                </span>

                <div>
                  <strong>
                    Meaningful connections
                  </strong>

                  <small>
                    Find someone who matches
                    your interests.
                  </small>
                </div>

              </div>


              <div>

                <span className={styles.icon}>
                  <i className="fas fa-shield-alt"></i>
                </span>

                <div>
                  <strong>
                    Safety first
                  </strong>

                  <small>
                    Verified companions and
                    secure interactions.
                  </small>
                </div>

              </div>


              <div>

                <span className={styles.icon}>
                  <i className="fas fa-heart"></i>
                </span>

                <div>
                  <strong>
                    Companionship that matters
                  </strong>

                  <small>
                    Coffee, movies, shopping,
                    walks and more.
                  </small>
                </div>

              </div>

            </div>

          </div>

        </div>


        {/* RIGHT */}

        <div className={styles.right}>

          <div className={styles.formCard}>

            <div className={styles.formHeader}>

              <div className={styles.mobileIcon}>
                <i className="fas fa-user-plus"></i>
              </div>

              <h2>
                Create your account
              </h2>

              <p>
                Start your Nuvoria journey today
              </p>

            </div>


            <form
              onSubmit={handleSubmit}
            >

              {/* NAME */}

              <div className={styles.twoColumns}>

                <div className={styles.field}>

                  <label>
                    First name
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={
                      formData.firstName
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>


                <div className={styles.field}>

                  <label>
                    Last name
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={
                      formData.lastName
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>

              </div>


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


              {/* PHONE */}

              <div className={styles.field}>

                <label>
                  Mobile number
                </label>

                <div className={styles.inputWrap}>

                  <i className="fas fa-mobile-alt"></i>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              {/* PASSWORD */}

              <div className={styles.field}>

                <label>
                  Password
                </label>

                <div className={styles.inputWrap}>

                  <i className="fas fa-lock"></i>

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    placeholder="Create a password"
                    value={
                      formData.password
                    }
                    onChange={
                      handleChange
                    }
                    required
                    minLength={8}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className={
                      styles.eyeButton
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


              {/* CONFIRM */}

              <div className={styles.field}>

                <label>
                  Confirm password
                </label>

                <div className={styles.inputWrap}>

                  <i className="fas fa-lock"></i>

                  <input
                    type={
                      showConfirm
                        ? "text"
                        : "password"
                    }
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={
                      formData.confirmPassword
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirm(
                        !showConfirm
                      )
                    }
                    className={
                      styles.eyeButton
                    }
                  >

                    <i
                      className={
                        showConfirm
                          ? "fas fa-eye-slash"
                          : "fas fa-eye"
                      }
                    ></i>

                  </button>

                </div>

              </div>


              {/* TERMS */}

              <label className={styles.terms}>

                <input
                  type="checkbox"
                  name="agree"
                  checked={
                    formData.agree
                  }
                  onChange={
                    handleChange
                  }
                />

                <span>
                  I agree to the{" "}
                  <Link href="/terms">
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy">
                    Privacy Policy
                  </Link>
                </span>

              </label>


              {/* SUBMIT */}

              <button
                type="submit"
                className={styles.submit}
                disabled={loading}
              >

                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <i className="fas fa-arrow-right"></i>
                  </>
                )}

              </button>

            </form>


            {/* LOGIN */}

            <p className={styles.loginText}>

              Already have an account?

              <Link href="/login">
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}