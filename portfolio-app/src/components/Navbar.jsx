import React from "react";

const Navbar = () => {
  return (
    <nav
      id="navbar-top"
      className="navbar navbar-expand-lg navbar-light bg-white sticky-top"
    >
      <div className="container-fluid px-5">
        <a
          className="navbar-brand fw-bold fs-2"
          href="#"
          style={{ color: "#3f396d" }}
        >
          Portfolio
        </a>

        {/* Toggle button for mobile view */}
        <button
          className="nav-menu d-md-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <i className="bi bi-menu-button-fill"></i>
        </button>

        {/* Navbar links */}
        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarNav"
        >
          <ul className="navbar-nav gap-4" style={{ fontSize: "1.1rem" }}>
            <li className="nav-item">
              <a className="nav-link" aria-current="page" href="#home">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#service">
                Service
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#projects">
                Projects
              </a>
            </li>
          </ul>
        </div>

        {/* Contact button */}
        <a
          href="#contact"
          className="c-btn ms-4 py-2 px-4 rounded-pill d-none d-md-inline-block"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
