import styles from "@/assets/css/home/howitworks.module.css";

const steps = [
  {
    number: "01",
    icon: "fa-search",
    title: "Tell us what you need",
    text: "Choose your activity, date, time & location.",
  },
  {
    number: "02",
    icon: "fa-users",
    title: "Choose your companion",
    text: "Browse verified companions and select the one you prefer.",
  },
  {
    number: "03",
    icon: "fa-handshake",
    title: "Meet, connect & enjoy",
    text: "Meet your companion and enjoy your time.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className={styles.section}
    >

      <div className={styles.steps}>
      <h2>
        Your Companion.<br/>
        <span> Just 3 Simple Steps.</span>
      </h2>

        {steps.map((step) => {

          return (
            <div
              className={styles.step}
              key={step.number}
            >

              <div className={styles.icon}>
                <i className={`fas ${step.icon}`}></i>
              </div>

              <div className={styles.number}>
                {step.number}
              </div>

              <div className={styles.stepContent}>

                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.text}
                </p>

              </div>

            </div>
          );

        })}

      </div>

    </section>
  );
}