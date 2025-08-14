// src/components/Navbar.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa"; // import user icon

const Navbar = () => {
  const [active, setActive] = useState("home"); // default active link

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "#1b3a1b", padding: "1rem 2rem" }}
    >
      <a
        className="navbar-brand fw-bold d-flex align-items-center"
        href="/"
        style={{ color: "#a8e6a3" }}
      >
        <FaUser style={{ marginRight: "0.5rem", fontSize: "1.2rem" }} />
        Aisha Nalweyiso
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          {links.map((link) => (
            <li className="nav-item" key={link.name}>
              <Link
                to={link.path}
                onClick={() => setActive(link.name.toLowerCase())}
                className="nav-link"
                style={{
                  color:
                    active === link.name.toLowerCase() ? "#a8e6a3" : "#e0e0e0",
                  transition: "color 0.3s",
                  position: "relative",
                  marginRight: "1rem",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#7dd17d")}
                onMouseLeave={(e) =>
                  (e.target.style.color =
                    active === link.name.toLowerCase()
                      ? "#a8e6a3"
                      : "#e0e0e0")
                }
              >
                {link.name}
                {active === link.name.toLowerCase() && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: "-4px",
                      left: "0",
                      width: "100%",
                      height: "2px",
                      backgroundColor: "#a8e6a3",
                    }}
                  ></span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
