import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="overlay"></div>

      <div className="hero-content">

        <h1>
          Find Your Perfect Stay
        </h1>

        <p>
          Discover Luxury Hotels, Resorts & Villas
          across India's most beautiful destinations.
        </p>

        <Link to="/hotels">
          <button className="hero-btn">
            Explore Hotels →
          </button>
        </Link>

      </div>

    </section>
  );
}

export default Hero;