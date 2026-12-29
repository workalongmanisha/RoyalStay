
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">

      <Link to="/" className="logo" onClick={closeMenu}>
        🏨 RoyalStay
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/hotels" onClick={closeMenu}>Hotels</Link>
        <Link to="/my-bookings" onClick={closeMenu}>My Bookings</Link>
      
        <Link to="/contact" onClick={closeMenu}>Contact</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>
      </nav>

      <div className={`buttons ${menuOpen ? "buttons-open" : ""}`}>
        <Link to="/login" onClick={closeMenu}>
          <button className="login-btn">Login</button>
        </Link>

      </div>

    </header>
  );
}

export default Header;
