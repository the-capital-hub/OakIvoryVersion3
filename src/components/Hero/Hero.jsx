import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Link,
} from "lucide-react";
import { motion } from "framer-motion";

import "./Hero.css";


const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* IMAGE */}
      <div className="hero-visual">
        <motion.img
          src="https://images.squarespace-cdn.com/content/v1/67aa1f550104cc625ae169b3/b0e78b40-e61f-4903-9187-5cbd629a46a4/caroline-lm-QA9fRIi6sFw-unsplash.jpg"
          alt="Dentist consulting with a patient"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 1.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        <div className="hero-visual-overlay" />
      </div>


      {/* NAVIGATION */}
      <nav className="hero-nav">

        <a href="#home" className="hero-logo">
          <span className="hero-logo-mark">
            O
          </span>

          <span className="hero-logo-name">
            OAK & IVORY
          </span>
        </a>


        <div className="hero-nav-links">

          <a href="#about-details">
            About
          </a>

          <a href="#services">
            Services
          </a>

          <a href="#doctors">
            Doctors
          </a>

          <a href="#ivy">
            Ivy AI
          </a>

        </div>


        <a
          href="#booking"
          className="hero-book"
        >
          <CalendarDays size={14} />

          <span>
            Book a visit
          </span>

          <ArrowUpRight size={14} />
        </a>

      </nav>


      {/* MAIN */}
      <div className="hero-content">

        


        <motion.h1
          className="hero-title"
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          Dentistry
          <br />

          <span>
            with
          </span>{" "}

          <em>
            intention.
          </em>
        </motion.h1>


        <motion.div
          className="hero-copy"
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.75,
          }}
        >

          <p>
            Thoughtful dental care shaped by
            precision, comfort and a deeper
            understanding of every smile.
          </p>


          <div className="hero-actions">
            

       <a
  href="/booking"
  className="hero-primary"
>
  <span>
    Book a consultation
  </span>

  <span className="hero-primary-icon">
    <ArrowUpRight size={16} />
  </span>
</a>


            <a
              href="#services"
              className="hero-secondary"
            >
              Explore treatments

              <ArrowUpRight size={13} />
            </a>

          </div>

        </motion.div>

      </div>


      {/* IMAGE CAPTION */}
      


      {/* BOTTOM INFO */}
      {/* <div className="hero-footer">

        <div className="hero-footer-left">

          <span>
            EST.
          </span>

          <strong>
            2012
          </strong>

        </div>


        <div className="hero-footer-center">
          Precision · Comfort · Trust
        </div>


        <div className="hero-footer-right">

          <span>
            Scroll
          </span>

          <ChevronDown size={13} />

        </div>

      </div> */}


      {/* VERTICAL LINE */}
      <div className="hero-vertical-line" />

    </section>
  );
};

export default Hero;