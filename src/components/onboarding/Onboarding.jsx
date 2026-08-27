"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import onboardingData from "./onboardingData";

import "@/assets/css/onboarding/onboarding.css";

export default function Onboarding() {
  const router = useRouter();

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    if (current < onboardingData.length - 1) {
      setCurrent(current + 1);
    }
  };

  const skip = () => {
    setCurrent(onboardingData.length - 1);
  };

  return (
    <div className="onboarding">

      <div className="skip">
        {current !== 2 && (
          <button onClick={skip}>Skip</button>
        )}
      </div>

      <motion.div
        className="slider"
        animate={{
          x: `-${current * 100}%`,
        }}
        transition={{
          duration: .45,
        }}
      >
        {onboardingData.map((item) => (
          <div className="slide" key={item.id}>
            <div className="onboardinggrid">
              <div className="imageSection">
                <img src={item.image.src} alt="" />
              </div>
              <div>
                <h1>{item.title}</h1>
                <p>{item.description}</p>
                <div className="bottom">

        <div className="dots">

          {onboardingData.map((_, index) => (
            <span
              key={index}
              className={current === index ? "active" : ""}
            />
          ))}

        </div>

        {current !== 2 ? (
          <button
            className="primaryBtn"
            onClick={nextSlide}
          >
            Next
          </button>
        ) : (
          <button
            className="primaryBtn"
            onClick={() => router.push("/home")}
          >
            Get Started
          </button>
        )}

      </div>
              </div>
            </div>
          </div>
        ))}
      </motion.div>

    </div>
  );
}