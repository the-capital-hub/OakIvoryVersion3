import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";

import "./BookingPage.css";

const treatments = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Teeth Whitening",
  "Smile Design",
  "Emergency Care",
];

const timeSlots = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "04:00 PM",
  "05:30 PM",
];

const BookingPage = () => {
  const [selectedTreatment, setSelectedTreatment] = useState(
    "General Dentistry"
  );

  const [selectedTime, setSelectedTime] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="booking-page">

      {/* =================================================
          TOP HEADER
      ================================================= */}

      <header className="booking-header">

        <Link
          to="/"
          className="booking-back"
        >
          <ArrowLeft size={14} />
          <span>
            Back to home
          </span>
        </Link>


        <Link
          to="/"
          className="booking-logo"
        >
          <span>
            OAK & IVORY
          </span>

          <small>
            DENTAL STUDIO
          </small>
        </Link>


        <span className="booking-header-label">
          Appointment
        </span>

      </header>


      {/* =================================================
          HERO
      ================================================= */}

      <section className="booking-hero">

        <div className="booking-hero-content">

          <motion.span
            className="booking-kicker"
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            Book a consultation
          </motion.span>


          <motion.h1
            initial={{
              opacity: 0,
              y: 35,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Let's make time
            <br />

            <span style={{lineHeight:"1.1"}}>
              for your smile.
            </span>
          </motion.h1>


          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
          >
            Choose a convenient time and tell us
            a little about what you need. Our team
            will take care of the rest.
          </motion.p>

        </div>


        <div className="booking-hero-image">

          <img
            src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1800&q=90"
            alt="Dental consultation"
          />

        </div>

      </section>


      {/* =================================================
          BOOKING AREA
      ================================================= */}

      <section className="booking-area">

        <div className="booking-area-label">

          <span>
            01
          </span>

          <span>
            Appointment details
          </span>

        </div>


        <div className="booking-grid">

          {/* =============================================
              FORM
          ============================================= */}

          <div className="booking-form-wrapper">

            {!submitted ? (

              <form
                className="booking-form"
                onSubmit={handleSubmit}
              >

                {/* NAME */}

                <div className="booking-field">

                  <label>
                    Your name
                  </label>

                  <div className="booking-input-wrap">

                    <UserRound size={14} />

                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                    />

                  </div>

                </div>


                {/* EMAIL + PHONE */}

                <div className="booking-two-fields">

                  <div className="booking-field">

                    <label>
                      Email address
                    </label>

                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                    />

                  </div>


                  <div className="booking-field">

                    <label>
                      Phone number
                    </label>

                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                    />

                  </div>

                </div>


                {/* TREATMENT */}

                <div className="booking-field">

                  <label>
                    What would you like help with?
                  </label>

                  <div className="booking-treatment-grid">

                    {treatments.map((treatment) => (

                      <button
                        type="button"
                        key={treatment}
                        className={
                          selectedTreatment === treatment
                            ? "booking-treatment active"
                            : "booking-treatment"
                        }
                        onClick={() =>
                          setSelectedTreatment(treatment)
                        }
                      >

                        <span>
                          {treatment}
                        </span>

                        {selectedTreatment === treatment && (
                          <Check size={12} />
                        )}

                      </button>

                    ))}

                  </div>

                </div>


                {/* DATE */}

                <div className="booking-field">

                  <label>
                    Preferred date
                  </label>

                  <div className="booking-input-wrap">

                    <CalendarDays size={14} />

                    <input
                      type="date"
                      required
                    />

                  </div>

                </div>


                {/* TIME */}

                <div className="booking-field">

                  <label>
                    Preferred time
                  </label>

                  <div className="booking-time-grid">

                    {timeSlots.map((time) => (

                      <button
                        type="button"
                        key={time}
                        className={
                          selectedTime === time
                            ? "booking-time active"
                            : "booking-time"
                        }
                        onClick={() =>
                          setSelectedTime(time)
                        }
                      >

                        <Clock3 size={12} />

                        {time}

                      </button>

                    ))}

                  </div>

                </div>


                {/* MESSAGE */}

                <div className="booking-field">

                  <label>
                    Anything you'd like us to know?
                  </label>

                  <textarea
                    rows="4"
                    placeholder="Tell us anything that may help us prepare for your visit..."
                  />

                </div>


                {/* SUBMIT */}

                <button
                  type="submit"
                  className="booking-submit"
                >

                  <span>
                    Request appointment
                  </span>

                  <span>
                    <ArrowUpRight size={14} />
                  </span>

                </button>


                <p className="booking-disclaimer">
                  By submitting this form, you are
                  requesting an appointment. Our team
                  will contact you to confirm availability.
                </p>

              </form>

            ) : (

              /* SUCCESS */

              <motion.div
                className="booking-success"
                initial={{
                  opacity: 0,
                  scale: 0.96,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
              >

                <div className="booking-success-icon">
                  <Check size={22} />
                </div>

                <span>
                  Request received
                </span>

                <h2>
                  Thank you.
                  <br />

                  <em>
                    We'll be in touch.
                  </em>
                </h2>

                <p>
                  We've received your appointment
                  request for{" "}
                  <strong>
                    {selectedTreatment}
                  </strong>
                  . Our team will contact you shortly
                  to confirm your appointment.
                </p>

                <Link
                  to="/"
                  className="booking-success-link"
                >
                  Back to home
                  <ArrowUpRight size={13} />
                </Link>

              </motion.div>

            )}

          </div>


          {/* =============================================
              SIDE INFORMATION
          ============================================= */}

          <aside className="booking-sidebar">

            <div className="booking-sidebar-card">

              <span className="booking-sidebar-label">
                Your appointment
              </span>


              <div className="booking-summary">

                <div>
                  <span>
                    Treatment
                  </span>

                  <strong>
                    {selectedTreatment}
                  </strong>
                </div>


                <div>
                  <span>
                    Preferred time
                  </span>

                  <strong>
                    {selectedTime || "Not selected"}
                  </strong>
                </div>

              </div>

            </div>


            <div className="booking-sidebar-info">

              <div>

                <MapPin size={15} />

                <section>

                  <span>
                    Visit us
                  </span>

                  <p>
                    42 Indiranagar
                    <br />
                    100 Feet Road
                    <br />
                    Bengaluru, India
                  </p>

                </section>

              </div>


              <div>

                <Clock3 size={15} />

                <section>

                  <span>
                    Opening hours
                  </span>

                  <p>
                    Monday — Saturday
                    <br />
                    9:00 AM — 7:00 PM
                  </p>

                </section>

              </div>


              <div>

                <Phone size={15} />

                <section>

                  <span>
                    Call us
                  </span>

                  <a href="tel:+919876543210">
                    +91 98765 43210
                  </a>

                </section>

              </div>

            </div>


            <div className="booking-sidebar-note">

              <span>
                First visit?
              </span>

              <p>
                Don't worry. We'll guide you through
                everything when you arrive.
              </p>

            </div>

          </aside>

        </div>

      </section>


      {/* =================================================
          BOTTOM CTA
      ================================================= */}

      

    </main>
  );
};

export default BookingPage;