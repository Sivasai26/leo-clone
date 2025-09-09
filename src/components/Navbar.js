import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // removed ChevronDown
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [openMenu, setOpenMenu] = useState(null); // desktop dropdowns

  const services = ["Design", "Technology", "Marketing"];
  const about = ["About Us", "Career", "Team"];

  const toggleDropdown = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu); // toggle open/close
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-logo">
            <div className="navbar-logo-icon">L</div>
            <span>leo9</span>
          </div>

          {/* Desktop Menu */}
          <ul className="navbar-menu">
            <li>Work</li>

            {/* Services */}
            <li
              className={`dropdown ${openMenu === "services" ? "open" : ""}`}
              onClick={() => toggleDropdown("services")}
              style={{ cursor: "pointer" }}
            >
              Services
              {openMenu === "services" && (
                <ul className="dropdown-menu">
                  {services.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </li>

            <li>Clients</li>

            {/* About */}
            <li
              className={`dropdown ${openMenu === "about" ? "open" : ""}`}
              onClick={() => toggleDropdown("about")}
              style={{ cursor: "pointer" }}
            >
              About
              {openMenu === "about" && (
                <ul className="dropdown-menu">
                  {about.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </li>

            <li>Knowledge</li>

            <li>
              <button className="contact-btn">Contact</button>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && <MobileMenu />}
      </nav>

      {/* Horizontal line */}
<div className={`navbar-hr-container ${openMenu ? "expanded" : ""}`}>
  <div className="navbar-hr"></div>
</div>

    </>
  );
}

function MobileMenu() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const services = ["Design", "Technology", "Marketing"];
  const about = ["About Us", "Career", "Team"];

  return (
    <ul className="mobile-menu">
      <li>Work</li>

      <li
        onClick={() =>
          setOpenDropdown(openDropdown === "services" ? null : "services")
        }
        style={{ cursor: "pointer" }}
      >
        Services
        {openDropdown === "services" && (
          <ul className="mobile-submenu">
            {services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </li>

      <li>Clients</li>

      <li
        onClick={() =>
          setOpenDropdown(openDropdown === "about" ? null : "about")
        }
        style={{ cursor: "pointer" }}
      >
        About
        {openDropdown === "about" && (
          <ul className="mobile-submenu">
            {about.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </li>

      <li>Knowledge</li>
      <li>
        <button className="contact-btn">Contact</button>
      </li>
    </ul>
  );
}
