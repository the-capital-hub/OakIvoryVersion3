import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import "./Approach.css";

const principles = [
  {
    number: "01",
    title: "Patient first",
    text: "Your comfort, concerns and individual needs guide every decision.",
  },
  {
    number: "02",
    title: "Clear communication",
    text: "Simple explanations so you always understand your treatment.",
  },
  {
    number: "03",
    title: "Experienced care",
    text: "Clinical expertise delivered with a calm, considered approach.",
  },
  {
    number: "04",
    title: "Modern technology",
    text: "Thoughtful technology for accurate diagnosis and treatment planning.",
  },
];

const Approach = () => {
  return (
    <section className="approach" id="approach">

      {/* TOP BAR */}
      


      {/* MAIN INTRO */}
      <div className="approach-intro">

        <motion.div
          className="approach-title-wrap"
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
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          

          <h2>
            Dentistry should
            <br />
            <em>feel different.</em>
          </h2>

        </motion.div>


        <motion.div
          className="approach-short-copy"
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
          <span>01</span>

          <p>
            Good dentistry isn't only about treating teeth.
            It's about understanding the person sitting in
            the chair.
          </p>
        </motion.div>

      </div>


      {/* FEATURE IMAGE */}
      <motion.div
        className="approach-visual"
        initial={{
          opacity: 0,
          y: 35,
          scale: 0.985,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <img
          src="https://images.pexels.com/photos/3845983/pexels-photo-3845983.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="Dentist consulting with a patient"
          loading="lazy"
        />

        <div className="approach-visual-overlay" />

        

        <div className="approach-visual-bottom">
          <span>CARE WITH INTENTION</span>

          <strong>
            Calm care.
            <br />
            Clear decisions.
          </strong>
        </div>

      </motion.div>


      {/* DESCRIPTION */}
      <div className="approach-description">

        <span className="approach-description-number">
          02
        </span>

        <div>

          <p>
            We take the time to listen, explain your options
            clearly and create a treatment plan that feels
            right for you.
          </p>

          <a
            href="#doctors"
            className="approach-link"
          >
            Meet our dentists

            <span>
              <ArrowUpRight size={14} />
            </span>
          </a>

        </div>

      </div>


      {/* PRINCIPLES */}
      <div className="approach-principles">

        {principles.map((item, index) => (
          <motion.article
            className="approach-principle"
            key={item.number}
            initial={{
              opacity: 0,
              y: 18,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.55,
              delay: index * 0.06,
            }}
          >

            <span className="approach-principle-number">
              {item.number}
            </span>

            <div>
              <h3>
                {item.title}
              </h3>

              <p>
                {item.text}
              </p>
            </div>

          </motion.article>
        ))}

      </div>

    </section>
  );
};

export default Approach;