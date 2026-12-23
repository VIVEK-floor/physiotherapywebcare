
import { Activity, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2><Activity size={25} /> PhysioCare</h2>
          <p>
            Helping you move better, feel stronger,
            and live a healthier life through
            personalized physiotherapy care.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Information</h3>
          <p><Phone size={16} /> +91 XXXXX XXXXX</p>
          <p><Mail size={16} /> info@physiocare.com</p>
          <p><MapPin size={16} /> Your City, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} PhysioCare.
        All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
