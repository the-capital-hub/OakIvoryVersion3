import { Quote, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import "./Testimonials.css";

const testimonials = [
  {
    rating: 4.8,
    quote:
      "From the first consultation, everything felt calm and genuinely personal. I never felt rushed or pressured.",
    name: "Priya S.",
    treatment: "Smile Design",
  },
  {
    rating: 4.3,
    quote:
      "The team explained every step clearly and made what I had been avoiding for years feel surprisingly easy.",
    name: "Rahul M.",
    treatment: "Dental Implants",
  },
  {
    rating: 4.5,
    quote:
      "Beautiful clinic, thoughtful doctors and an experience that feels completely different from a typical dental visit.",
    name: "Aisha K.",
    treatment: "General Dentistry",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">

      <div className="testimonials-container">

        {/* HEADER */}
        <div className="testimonials-heading">

          <motion.div
            className="testimonials-title"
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
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span>Patient experiences</span>

            <h2>
              Good care leaves
              <br />
              <em>an impression.</em>
            </h2>
          </motion.div>


          <motion.p
            className="testimonials-intro"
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
              amount: 0.25,
            }}
            transition={{
              duration: 0.65,
              delay: 0.1,
            }}
          >
            The most meaningful measure of our
            work is how patients feel when they
            leave.
          </motion.p>

        </div>


        {/* TESTIMONIAL CARDS */}
        <div className="testimonials-grid">

  {testimonials.map((item, index) => (
    <motion.article
      className="testimonial-card"
      key={item.name}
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
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >

      <div className="testimonial-card-icon">
        <Quote size={18} />
      </div>


      {/* RATING */}

      <div className="testimonial-rating" style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>

        <div className="testimonial-stars">
          ★★★★★
        </div>
      <div>
         <strong>
          {item.rating}
        </strong>

      </div>
       

        

      </div>


      <p className="testimonial-quote">
        “{item.quote}”
      </p>


      <div className="testimonial-card-footer">

        <div>
          <strong>
            {item.name}
          </strong>

          <span>
            {item.treatment}
          </span>
        </div>

        <div className="testimonial-arrow">
          <ArrowUpRight size={13} />
        </div>

      </div>

    </motion.article>
  ))}

</div>

      </div>

    </section>
  );
};

export default Testimonials;