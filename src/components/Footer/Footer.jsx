import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">

      {/* MAIN FOOTER */}

      <div className="footer-main">

        {/* BRAND */}

        <div className="footer-brand">

          <div className="footer-logo">
            Oak
            <span>&</span>
            Ivory
          </div>

          <p>
            Thoughtful dentistry for people
            who value comfort, confidence
            and long-term care.
          </p>

          <Link
  to="/booking"
  className="footer-book"
>
  <span>
    Book a consultation
  </span>

  <span className="footer-book-icon">
    <ArrowUpRight size={13} />
  </span>
</Link>

        </div>


        {/* EXPLORE */}

        <div className="footer-column">

  <span className="footer-column-title">
    Explore
  </span>

  <Link to="/">
    Home
  </Link>

  <Link to="/about">
    About
  </Link>

  <Link to="/services">
    Services
  </Link>

  <Link to="/doctors">
    Our doctors
  </Link>

  <Link to="/experience">
    Experience
  </Link>

</div>


        {/* TREATMENTS */}

        <div className="footer-column">

          <span className="footer-column-title">
            Treatments
          </span>

          <a href="#services">
            General dentistry
          </a>

          <a href="#services">
            Cosmetic dentistry
          </a>

          <a href="#services">
            Dental implants
          </a>

          <a href="#services">
            Emergency care
          </a>

        </div>


        {/* CONTACT */}

        <div className="footer-column footer-contact">

          <span className="footer-column-title">
            Find us
          </span>

          <div className="footer-contact-item">

            <MapPin size={13} />

            <span>
              42 Indiranagar
              <br />
              100 Feet Road
              <br />
              Bengaluru, India
            </span>

          </div>


          <a
            href="tel:+919876543210"
            className="footer-contact-item"
          >

            <Phone size={13} />

            <span>
              +91 98765 43210
            </span>

          </a>


          <a
            href="mailto:hello@oakandivory.in"
            className="footer-contact-item"
          >

            <Mail size={13} />

            <span>
              hello@oakandivory.in
            </span>

          </a>

        </div>

      </div>


      {/* LARGE BRAND */}

      <div className="footer-big-text">
        <span>OAK</span>
        <span>&</span>
        <span>IVORY</span>
      </div>


      {/* BOTTOM */}

      <div className="footer-bottom">

        <div className="footer-bottom-left">

          <span>
            © 2026 Oak & Ivory
          </span>

          <span>
            Bengaluru · India
          </span>

        </div>


        <a
          href="#home"
          className="footer-top"
        >

          <span>
            Back to top
          </span>

          <span className="footer-top-icon">
            <ArrowUpRight size={12} />
          </span>

        </a>

      </div>

    </footer>
  );
};

export default Footer;