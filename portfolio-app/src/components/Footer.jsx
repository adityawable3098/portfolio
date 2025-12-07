// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="text-center text-muted py-4">
      <h3 className="text-white pt-4" data-aos="fade-up">Portfolio</h3>

      {/* Navigation links */}
      <div className="link-group mt-5" data-aos="fade-up">
        <a href="#home">Home</a>
        <div className="vr"></div>
        <a href="#about">About</a>
        <div className="vr"></div>
        <a href="#service">Service</a>
        <div className="vr"></div>
        <a href="#projects">Projects</a>
        <div className="vr"></div>
        <a href="#contact">Contact</a>
      </div>

      {/* Social links */}
      <div className="social-links mt-5" data-aos="fade-up">
        <a href="https://www.linkedin.com/in/aditya-wable-4a26a62aa" target="_blank" rel="noreferrer" className="rounded-pill linkedin">
          <i className="bi bi-linkedin"></i>
        </a>
        <a href="https://github.com/adityawable3098" target="_blank" rel="noreferrer" className="rounded-pill github">
          <i className="bi bi-github"></i>
        </a>
        <a href="https://wa.me/917350642196" target="_blank" rel="noreferrer" className="rounded-pill whatsapp">
          <i className="bi bi-whatsapp"></i>
        </a>
        <a href="mailto:adityawable3098@gmail.com" className="rounded-pill email">
          <i className="bi bi-envelope-fill"></i>
        </a>
      </div>

      <hr className="text-muted my-4" />

      {/* Back-to-top button */}
      <button
        id="btn-back-to-top"
        style={{ display: "none" }}
        className="btn btn-primary"
        aria-label="Back to top"
      >
        ↑
      </button>

     
      <p>Copyright 2025 Portfolio | All Rights Reserved.</p>
    </footer>
  );
}
