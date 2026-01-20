import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
      <div className="container px-4">

        {/* Brand */}
        <a className="navbar-brand fw-bold fs-2" href="#home" style={{ color: "#3f396d" }}>
          Portfolio
        </a>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Items */}
        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Links go to center/right properly */}
          <ul className="navbar-nav ms-auto me-4 gap-4" style={{ fontSize: "1.1rem" }}>
            <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#service">Service</a></li>
            <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
            <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
          </ul>

          {/* Contact always right */}
          <a href="#contact" className="c-btn py-2 px-4 rounded-pill">
            Contact
          </a>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
