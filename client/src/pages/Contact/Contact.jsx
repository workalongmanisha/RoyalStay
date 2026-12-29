import "./Contact.css";

function Contact() {
  return (
    <section className="contact">

      <div className="contactHeading">

        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you. Get in touch with RoyalStay Hotels.
        </p>

      </div>

      <div className="contactContainer">

        <div className="contactInfo">

          <h2>Get In Touch</h2>

          <p>📍 Jaipur, Rajasthan, India</p>

          <p>📞 +91 98765 43210</p>

          <p>📧 support@royalstay.com</p>

          <p>🕒 Open 24 × 7</p>

          <div className="socialIcons">

            <span>📘</span>

            <span>📷</span>

            <span>💼</span>

            <span>🐦</span>

          </div>

        </div>

        <form className="contactForm">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="text"
            placeholder="Phone Number"
          />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button>
            Send Message
          </button>

        </form>

      </div>

      <div className="mapSection">

        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=Jaipur&output=embed"
          loading="lazy"
        ></iframe>

      </div>

    </section>
  );
}

export default Contact;