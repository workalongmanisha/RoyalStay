import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        🏨 RoyalStay
      </div>

      <nav className="nav">

        <Link to="/">Home</Link>

        <Link to="/hotels">Hotels</Link>

        <Link to="/my-bookings">My Bookings</Link>

        <Link to="/destinations">Destinations</Link>

        <Link to="/contact">Contact</Link>

        <Link to="/about">About</Link>

        

      </nav>

      <div className="buttons">

        <Link to="/login">
          <button className="login-btn">
            Login
          </button>
        </Link>

      

      </div>

    </header>
  );
}

export default Header;