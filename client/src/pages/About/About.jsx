import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="aboutHero">

        <h1>About RoyalStay Hotels</h1>

        <p>
          Experience luxury, comfort and unforgettable hospitality
          across India's finest destinations.
        </p>

      </div>

      <div className="aboutContainer">

        <div className="aboutImage">

          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200"
            alt="RoyalStay Hotel"
          />

        </div>

        <div className="aboutContent">

          <h2>Our Story</h2>

          <p>
            RoyalStay Hotels is one of India's fastest-growing hotel booking
            platforms. We connect travelers with luxury hotels, premium
            resorts and budget-friendly stays across the country.
          </p>

          <p>
            Our goal is to make every trip memorable by providing the best
            hotels at affordable prices with trusted customer support.
          </p>

          <Link to="/hotels">
            <button>Explore Hotels</button>
          </Link>

        </div>

      </div>

      <div className="stats">

        <div className="statCard">
          <h2>500+</h2>
          <p>Luxury Hotels</p>
        </div>

        <div className="statCard">
          <h2>10+</h2>
          <p>Popular Cities</p>
        </div>

        <div className="statCard">
          <h2>25K+</h2>
          <p>Happy Guests</p>
        </div>

        <div className="statCard">
          <h2>4.9 ★</h2>
          <p>Customer Rating</p>
        </div>

      </div>

      <div className="services">

        <h2>Why Choose RoyalStay?</h2>

        <div className="serviceGrid">

          <div className="serviceCard">
            🛏
            <h3>Luxury Rooms</h3>
            <p>Comfortable premium rooms for every traveler.</p>
          </div>

          <div className="serviceCard">
            🍽
            <h3>Fine Dining</h3>
            <p>Enjoy delicious food and world-class restaurants.</p>
          </div>

          <div className="serviceCard">
            🏊
            <h3>Swimming Pool</h3>
            <p>Relax and enjoy our luxurious swimming pools.</p>
          </div>

          <div className="serviceCard">
            📶
            <h3>Free WiFi</h3>
            <p>High-speed internet available in every hotel.</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;