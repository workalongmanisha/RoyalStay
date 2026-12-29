import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footerContainer">

        <div className="footerSection">

          <h2>RoyalStay</h2>

          <p>
            Discover luxury hotels across India with the best prices,
            premium comfort and unforgettable experiences.
          </p>

        </div>

        <div className="footerSection">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
         

        </div>

        <div className="footerLinks">
  <h3>Support</h3>

  <Link to="/help-center">Help Center</Link>
  <Link to="/privacy-policy">Privacy Policy</Link>
  <Link to="/terms">Terms & Conditions</Link>
  <Link to="/faqs">FAQs</Link>
</div>

        <div className="footerSection">

          <h3>Contact</h3>

          <p>📍 Jaipur, Rajasthan</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 support@royalstay.com</p>

          <div className="socialIcons">

            <a href="#">📘</a>
            <a href="#">📷</a>
            <a href="#">💼</a>
            <a href="#">🐦</a>

          </div>

        </div>

      </div>

  <div className="footerBottom">

<div className="footerBottom">

  <p>© 2026 RoyalStay Hotels. All Rights Reserved.</p>

  <Link
    to="/owner-login"
    className="ownerPortal"
  >
    👨‍💼 Owner Portal
  </Link>
</div>
</div>

    </footer>
 )};


export default Footer;