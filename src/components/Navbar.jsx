
import { NavLink } from "react-router-dom";
import { Activity, Menu, X, CalendarDays } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        <NavLink to="/" className="logo" onClick={closeMenu}>
          <Activity size={30} />
          <span>PhysioCare</span>
        </NavLink>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About Us
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          <NavLink
            to="/contact"
            className="appointment-btn"
            onClick={closeMenu}
          >
            <CalendarDays size={17} />
            Book Appointment
          </NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
