import React from "react";
import bannerImage from "../assets/profile.png"; // ✅ make sure this path is correct

const Home = () => {
  return (
    <section className="home pt-5 pb-5" id="home">
      <div className="row justify-content-evenly align-middle container mx-auto">
        {/* Left Column */}
        <div
          className="col-10 col-md-6 text-center text-md-start"
          data-aos="slide-right"
        >
          <h2 style={{ color: "#3f396d" }}>
            Hello! I Am <br />
            <span className="c-orange">Aditya Wable</span>
          </h2>

          <p className="text-muted">
            I'm a Computer Engineer passionate about Web Development, Database
            Management, and Software Solutions. Skilled in HTML, CSS,
            JavaScript, Bootstrap, React JS, SpringBoot, Microservices and Mysql .
          </p>

          {/* Buttons */}
          <a
            href="#contact"
            className="c-btn h-btn mt-3 py-3 px-5 rounded-pill d-inline-block"
          >
            Hire Me
          </a>
          <a href="#projects" className="link ms-4 d-none">
            See My Projects
          </a>
        </div>

        {/* Right Column - Image */}
        <div
          className="col-10 col-md-4 d-none d-md-block"
          data-aos="slide-left"
        >
          <img
            src={bannerImage}
            className="img-fluid"
            alt="banner"
          />
        </div>
      </div>
    </section>
    
  );
};

export default Home;
