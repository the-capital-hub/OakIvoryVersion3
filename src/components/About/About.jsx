import { ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

import "./About.css";

const About = () => {
  return (
    <section className="about" id="about-details">

      {/* =========================================
          TOP BAR
      ========================================= */}
      


      {/* =========================================
          MAIN
      ========================================= */}
      <div className="about-main">

        {/* HEADING */}
        <motion.div
          className="about-heading"
          initial={{
            opacity: 0,
            y: 40,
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
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="about-eyebrow">
            About Oak & Ivory
          </span>

          <h2>
            Dentistry
            <br />
            <span>that feels</span>
            <br />
            <span>human.</span>
          </h2>
        </motion.div>


        {/* =========================================
            MAIN IMAGE
        ========================================= */}
        <motion.div
          className="about-image"
          initial={{
            opacity: 0,
            scale: 0.94,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.18,
          }}
          transition={{
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <img
            src="https://images.pexels.com/photos/3845723/pexels-photo-3845723.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="Dentist providing care in a modern dental clinic"
          />

          <div className="about-image-overlay" />

          <div className="about-image-top">
            <span>05 / 05</span>
            <span>THE HUMAN SIDE OF DENTISTRY</span>
          </div>

          <div className="about-image-caption">
            <span>OAK & IVORY</span>

            <strong>
              Calm care.
              <br />
              Precise results.
            </strong>
          </div>

          <span className="about-image-number">
            05
          </span>
        </motion.div>


        {/* =========================================
            COPY
        ========================================= */}
        <motion.div
          className="about-copy"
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
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
        >
          <div className="about-copy-label">
            <span />
            Our approach
          </div>

          <p className="about-lead">
            We created Oak & Ivory around a
            simple belief: excellent dentistry
            should never feel intimidating.
          </p>

          <p>
            From your first consultation to
            ongoing care, every detail is
            thoughtfully considered. Our team
            combines clinical expertise, modern
            technology and a calm environment
            to create a more comfortable
            experience.
          </p>

          <a
            href="#doctors"
            className="about-link"
          >
            Meet our doctors

            <span>
              <ArrowUpRight size={13} />
            </span>
          </a>
        </motion.div>

      </div>


      {/* =========================================
          VALUES
      ========================================= */}
      <div className="about-values">

        <motion.div
          className="about-value"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-value-top">
            <span>01</span>
            <ShieldCheck size={14} />
          </div>

          <h3>
            Trust
          </h3>

          <p>
            Clear communication and honest
            treatment recommendations.
          </p>
        </motion.div>


        <motion.div
          className="about-value"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            delay: 0.08,
          }}
        >
          <div className="about-value-top">
            <span>02</span>
            <Award size={14} />
          </div>

          <h3>
            Expertise
          </h3>

          <p>
            Experienced clinicians focused
            on precise, considered care.
          </p>
        </motion.div>


        <motion.div
          className="about-value"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            delay: 0.16,
          }}
        >
          <div className="about-value-top">
            <span>03</span>
            <span className="about-value-dot" />
          </div>

          <h3>
            Comfort
          </h3>

          <p>
            A calm environment designed
            around the patient experience.
          </p>
        </motion.div>

      </div>


      {/* =========================================
          BOTTOM
      ========================================= */}
      <div className="about-bottom">

        <span>
          2026 · Oak & Ivory
        </span>

        <div />

        <span>
          Trust · Expertise · Comfort
        </span>

        <a href="#doctors">
          Discover the team
          <ArrowUpRight size={12} />
        </a>

      </div>

    </section>
  );
};

export default About;