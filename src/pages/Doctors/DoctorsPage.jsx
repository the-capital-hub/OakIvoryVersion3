import { ArrowUpRight, Plus } from "lucide-react";
import { motion } from "framer-motion";

import "./DoctorsPage.css";

const doctors = [
  {
    number: "01",
    name: "Dr. Ananya Rao",
    role: "Founder · Lead Dentist",
    specialty: "Cosmetic & Restorative Dentistry",
    description:
      "Focused on natural smile design and thoughtful restorative care, with an emphasis on comfort and long-term results.",
    image:
      "https://images.pexels.com/photos/37458354/pexels-photo-37458354.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    number: "02",
    name: "Dr. Arjun Mehta",
    role: "Consultant Dentist",
    specialty: "Implant & General Dentistry",
    description:
      "Combining modern techniques with a calm, precise approach to restore function, health and confidence.",
    image:
      "https://images.pexels.com/photos/37458351/pexels-photo-37458351.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    number: "03",
    name: "Dr. Meera Kapoor",
    role: "Consultant Dentist",
    specialty: "Preventive & Family Dentistry",
    description:
      "Passionate about making everyday dental care simple, comfortable and easy to understand for every patient.",
    image:
      "https://images.pexels.com/photos/37458147/pexels-photo-37458147.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const DoctorsPage = () => {
  return (
    <main className="doctors-page">

      {/* HERO */}

      <section className="doctors-page-hero">

        <div className="doctors-page-hero-image">
          <img
            src="https://images.pexels.com/photos/3845767/pexels-photo-3845767.jpeg?auto=compress&cs=tinysrgb&w=2200"
            alt="Oak & Ivory dental clinic"
          />

          <div className="doctors-page-hero-overlay" />
        </div>

        <div className="doctors-page-hero-content">

          <motion.span
            className="doctors-page-kicker"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            THE CLINICAL TEAM
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            People behind
            <br />
            <em>your smile.</em>
          </motion.h1>

          <motion.p
            className="doctors-page-hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
          >
            Experienced dentists combining clinical
            expertise, modern technology and genuine
            attention to every patient.
          </motion.p>

        </div>

        <div className="doctors-page-hero-meta">
          <span>01 / OUR TEAM</span>
          <span>OAK & IVORY · BENGALURU</span>

          <a href="#doctors-list">
            Meet the team
            <ArrowUpRight size={12} />
          </a>
        </div>

      </section>


      {/* INTRO */}

      <section className="doctors-page-intro">

        

        <div className="doctors-page-intro-grid">

          <div>
            <h2>
              Expertise with
              <br />
              <em>a human touch.</em>
            </h2>
          </div>

          <div className="doctors-page-intro-copy">
            <span className="doctors-page-line" />

            <p>
              The right dentist should make you feel
              informed, comfortable and confident.
              Our team takes time to listen before
              recommending the right path forward.
            </p>
          </div>

        </div>

      </section>


      {/* DOCTORS */}

      <section
        className="doctors-page-list"
        id="doctors-list"
      >

        <div className="doctors-page-list-top">
          <span>THE TEAM</span>

          <span>
            03 / 03
          </span>
        </div>


        <div className="doctors-page-grid">

          {doctors.map((doctor, index) => (
            <motion.article
              className="doctor-page-card"
              key={doctor.number}
              initial={{
                opacity: 0,
                y: 28,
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
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              {/* IMAGE */}

              <div className="doctor-page-image">

                <img
                  src={doctor.image}
                  alt={doctor.name}
                  loading="lazy"
                />

                <div className="doctor-page-image-overlay" />

                <span className="doctor-page-number">
                  {doctor.number}
                </span>

                <button
                  type="button"
                  className="doctor-page-plus"
                  aria-label={`View ${doctor.name}`}
                >
                  <Plus size={16} />
                </button>

                <span className="doctor-page-role">
                  {doctor.role}
                </span>

              </div>


              {/* INFO */}

              <div className="doctor-page-info">

                <div className="doctor-page-specialty">
                  <span>
                    {doctor.specialty}
                  </span>

                  <ArrowUpRight size={13} />
                </div>

                <h3>
                  {doctor.name}
                </h3>

                <p>
                  {doctor.description}
                </p>

                <a href="/booking">
                  Book a consultation
                  <ArrowUpRight size={12} />
                </a>

              </div>

            </motion.article>
          ))}

        </div>

      </section>


      {/* PHILOSOPHY */}

      <section className="doctors-page-philosophy">

        <div className="doctors-page-philosophy-heading">

          <span>
            HOW WE CARE
          </span>

          <h2>
            Expertise should
            <br />
            <em>feel personal.</em>
          </h2>

        </div>


        <div className="doctors-page-philosophy-items">

          <div>
            <span>01</span>

            <h3>
              Listen first.
            </h3>

            <p>
              We understand your concerns before
              recommending a treatment.
            </p>
          </div>


          <div>
            <span>02</span>

            <h3>
              Explain clearly.
            </h3>

            <p>
              Every option is explained simply so
              you can make an informed decision.
            </p>
          </div>


          <div>
            <span>03</span>

            <h3>
              Treat thoughtfully.
            </h3>

            <p>
              Modern dentistry with precision,
              comfort and long-term care in mind.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="doctors-page-cta">

        <div>

          <span>
            READY TO MEET YOUR DENTIST?
          </span>

          <h2>
            Your care starts
            <br />
            <em>with a conversation.</em>
          </h2>

        </div>

        <a href="/booking">
          Book a consultation
          <span>
            <ArrowUpRight size={14} />
          </span>
        </a>

      </section>

    </main>
  );
};

export default DoctorsPage;