import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import "./ServicesPage.css";

const treatments = [
  {
    number: "01",
    title: "General Dentistry",
    description:
      "Preventive and restorative care designed to keep your teeth healthy, comfortable and strong.",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=90",
  },
  {
    number: "02",
    title: "Cosmetic Dentistry",
    description:
      "Subtle smile improvements focused on natural results, balance and confidence.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=90",
  },
  {
    number: "03",
    title: "Dental Implants",
    description:
      "Precision-planned implant treatment designed to restore comfort, function and confidence.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=90",
  },
  {
    number: "04",
    title: "Emergency Care",
    description:
      "Prompt support for unexpected dental pain, damage and urgent concerns when you need it.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=90",
  },
];

const ServicesPage = () => {
  return (
    <main className="services-page">

      {/* HERO */}
      <section className="services-page-hero">

        <div className="services-page-hero-image">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2200&q=90"
            alt="Modern Oak and Ivory dental clinic"
          />

          <div className="services-page-hero-overlay" />
        </div>

        <div className="services-page-hero-content">

          <motion.span
            className="services-page-kicker"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            OUR TREATMENTS
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Care for
            <br />
            <span>every</span>
            <br />
            smile.
          </motion.h1>

        </div>

        

      </section>


      {/* INTRO */}
      <section className="services-page-intro">


        <div className="services-page-intro-grid">

          <motion.h2
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            Thoughtful care.
            <br />
            <span>Natural results.</span>
          </motion.h2>

          <motion.div
            className="services-page-intro-copy"
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              delay: 0.12,
            }}
          >
            <p>
              From everyday dental care to
              complete smile transformations,
              every treatment is planned around
              you.
            </p>

            <a href="#treatments">
              View treatments
              <ArrowDownRight size={13} />
            </a>
          </motion.div>

        </div>

      </section>


      {/* TREATMENTS */}
      <section
        className="services-page-treatments"
        id="treatments"
      >

        

        <div className="services-page-treatment-list">

          {treatments.map((treatment, index) => (

            <motion.article
              className="services-page-treatment"
              key={treatment.number}
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
              }}
            >

              <div className="services-page-treatment-number">
                {treatment.number}
              </div>

              <div className="services-page-treatment-image">

                <img
                  src={treatment.image}
                  alt={treatment.title}
                  loading="lazy"
                />

                <div className="services-page-treatment-overlay" />

              </div>

              <div className="services-page-treatment-content">

                <div>

                  <span className="services-page-treatment-label">
                    TREATMENT
                  </span>

                  <h3>
                    {treatment.title}
                  </h3>

                  <p>
                    {treatment.description}
                  </p>

                </div>

                <a
                  href="/booking"
                  className="services-page-treatment-link"
                >
                  <span>
                    Book consultation
                  </span>

                  <span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>

              </div>

            </motion.article>

          ))}

        </div>

      </section>


      {/* CTA */}
     <section className="services-page-cta">

  <div className="services-page-cta-image">
    <img
      src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1800&q=90"
      alt="Modern dental care"
    />

    <div className="services-page-cta-overlay" />
  </div>

  <div className="services-page-cta-content">

    <span className="services-page-cta-label">
      READY WHEN YOU ARE
    </span>

    <h2>
      Let's create a
      <br />
      <em>healthier smile.</em>
    </h2>

    <p>
      Tell us what you need.
      <br />
      We'll help you find the right treatment.
    </p>

    <a
      href="/booking"
      className="services-page-cta-button"
    >
      <span>Book a consultation</span>

      <span className="services-page-cta-icon">
        <ArrowUpRight size={14} />
      </span>
    </a>

  </div>

</section>

    </main>
  );
};

export default ServicesPage;