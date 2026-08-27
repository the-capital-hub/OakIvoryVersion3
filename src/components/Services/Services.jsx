import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import "./Services.css";

const services = [
  {
    number: "01",
    title: "General Dentistry",
    description:
      "Preventive and restorative care designed to keep your smile healthy for the long term.",
    image:
      "https://images.pexels.com/photos/5355703/pexels-photo-5355703.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    number: "02",
    title: "Cosmetic Dentistry",
    description:
      "Subtle smile improvements focused on natural results, balance and confidence.",
    image:
      "https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    number: "03",
    title: "Dental Implants",
    description:
      "Thoughtfully planned treatment that restores comfort, function and confidence.",
    image:
      "https://images.pexels.com/photos/6502043/pexels-photo-6502043.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    number: "04",
    title: "Emergency Care",
    description:
      "Prompt dental support when unexpected pain, damage or discomfort needs attention.",
    image:
      "https://images.pexels.com/photos/6627354/pexels-photo-6627354.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
];

const Services = () => {
  return (
    <section className="services" id="services">

      {/* SECTION HEADER */}
      


      {/* INTRO */}
      <motion.div
        className="services-intro"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          amount: 0.25,
        }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div>
          <span className="services-eyebrow">
            WHAT WE DO
          </span>

          <h2>
            Care for every
            <br />
            <em>kind of smile.</em>
          </h2>
        </div>

        <p>
          Thoughtful treatment, modern techniques
          and a calm experience from your first
          appointment onward.
        </p>
      </motion.div>


      {/* SERVICES */}
      <div className="services-list">

        {services.map((service, index) => (
          <motion.article
            className="service-item"
            key={service.number}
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
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
            }}
          >

            <span className="service-number">
              {service.number}
            </span>


            <div className="service-content">

              <h3>
                {service.title}
              </h3>

              <p>
                {service.description}
              </p>

              <a
                href="/booking"
                className="service-link"
              >
                <span>Explore treatment</span>

                <span className="service-link-icon">
                  <ArrowUpRight size={14} />
                </span>
              </a>

            </div>


            <div className="service-image">

              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
              />

              <div className="service-image-overlay" />

              <span className="service-image-number">
                {service.number}
              </span>

            </div>


            <div className="service-arrow">
              <ArrowUpRight size={18} />
            </div>

          </motion.article>
        ))}

      </div>


      {/* SMALL CTA */}
      <motion.div
        className="services-cta"
        initial={{
          opacity: 0,
          y: 15,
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
          duration: 0.7,
        }}
      >
        <span>
          NEED SOMETHING MORE SPECIFIC?
        </span>

        <a href="/services">
          View all treatments
          <ArrowUpRight size={14} />
        </a>
      </motion.div>

    </section>
  );
};

export default Services;