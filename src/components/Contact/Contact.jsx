import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "framer-motion";

import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        {/* HEADER */}
        <div className="contact-header">

          <motion.div
            className="contact-title"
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
            <span>Contact</span>

            <h2>
              Come say
              <br />
              <em>hello.</em>
            </h2>
          </motion.div>


          <motion.p
            className="contact-intro"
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
            Have a question or ready to plan your visit?
            Our team is here to help.
          </motion.p>

        </div>


        {/* MAIN */}
        <div className="contact-main">

          {/* DETAILS */}
          <motion.div
            className="contact-details"
            initial={{
              opacity: 0,
              x: -20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
            }}
          >

            {/* ADDRESS */}
            <div className="contact-item">

              <div className="contact-icon">
                <MapPin size={15} />
              </div>

              <div>
                <span>Visit us</span>

                <strong>
                  Oak & Ivory Dental Studio
                </strong>

                <p>
                  42 Indiranagar 100 Feet Road
                  <br />
                  Bengaluru, Karnataka 560038
                </p>
              </div>

            </div>


            {/* PHONE */}
            <div className="contact-item">

              <div className="contact-icon">
                <Phone size={15} />
              </div>

              <div>
                <span>Call us</span>

                <a href="tel:+919876543210">
                  +91 98765 43210
                </a>

                <p>
                  Monday — Saturday · 09:00 AM — 06:00 PM
                </p>
              </div>

            </div>


            {/* EMAIL */}
            <div className="contact-item">

              <div className="contact-icon">
                <Mail size={15} />
              </div>

              <div>
                <span>Email</span>

                <a href="mailto:hello@oakandivory.in">
                  hello@oakandivory.in
                </a>

                <p>
                  We usually respond within one working day.
                </p>
              </div>

            </div>


            {/* CTA */}
            <a
              href="/booking"
              className="contact-book"
            >
              Book an appointment

              <span>
                <ArrowUpRight size={14} />
              </span>
            </a>

          </motion.div>


          {/* LOCATION IMAGE */}
          <motion.div
            className="contact-location"
            initial={{
              opacity: 0,
              scale: 0.98,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <img
              src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=1800&q=85"
              alt="Bengaluru location"
            />

            <div className="contact-location-overlay" />

            <div className="contact-location-info">

              <MapPin size={15} />

              <div>
                <span>Find us</span>

                <strong>
                  Indiranagar, Bengaluru
                </strong>
              </div>

            </div>


            <a
              href="https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru"
              target="_blank"
              rel="noreferrer"
              className="contact-directions"
            >
              Get directions

              <ArrowUpRight size={13} />
            </a>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Contact;