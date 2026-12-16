import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Container from "react-bootstrap/Container";
import logo from "../assets/coscope-logo.png";
import "./Header.css";

// Link-uri
const NAV_LINKS = [
  { to: "/movies", label: "Filme" },
  { to: "/search", label: "Search" },
  { to: "/quiz", label: "Quiz" },
  { to: "/favourites", label: "Favorites" },
  { to: "/about", label: "About" },
];

function Header() {
  const [isDisplayed, setIsDisplayed] = useState(false);

  function toggleMenu() {
    setIsDisplayed((prevIsDisplayed) => !prevIsDisplayed);
  }

  function closeMenu() {
    setIsDisplayed(false);
  }

  const dropdownMenuClass = isDisplayed
    ? "custom-dropdown-menu display-mobile-menu"
    : "custom-dropdown-menu";

  return (
    <header className="Header">
      <nav className="nav bg-primary w-100">
        <Container>
          <Link to="/" className="p-3" onClick={closeMenu}>
            <img src={logo} alt="coscope logo" />
          </Link>

          <div className="menu-icon-container">
            <span
              onClick={toggleMenu}
              role="button"
              aria-label="Open menu"
              className="material-icons menu-icon text-light"
            >
              menu
            </span>

            <ul className={dropdownMenuClass}>
              {NAV_LINKS.map((link) => (
                <li key={link.to} className={isDisplayed ? "container" : ""}>
                  <NavLink
                    to={link.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `p-3 text-uppercase text-light${isActive ? " active-link" : ""}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </nav>
    </header>
  );
}

export default Header;
