import React from "react";
import serviceIcon1 from "../assets/service-icon1.png";
import serviceIcon2 from "../assets/service-icon2.png";

const Service = () => {
  return (
    <section className="expertise mt-5" id="service">
      <div className="heading text-center">
        <small>My Interest</small>
        <h3>
          Building Digital Experiences <br />
          through Web Development
        </h3>
      </div>

      <div className="row justify-content-evenly mt-5 container mx-auto">
        {/* Web Design Card */}
        <div className="col-10 col-md-4" data-aos="fade-up">
          <div className="service-card">
            <div className="img">
              <img
                src={serviceIcon1}
                className="w-25 img-fluid"
                alt="service icon"
              />
            </div>
            <div className="content mt-3">
              <h4>Web Design</h4>
              <p className="text-muted">
                Web design involves creating visually appealing and user-friendly
                interfaces for websites. Effective web design balances aesthetics,
                functionality, and user experience to engage visitors.
              </p>
              <a href="#" className="link">
                Read More
              </a>
            </div>
          </div>
        </div>

        {/* Web Development Card */}
        <div className="col-10 col-md-4" data-aos="fade-up">
          <div className="service-card">
            <div className="img">
              <img
                src={serviceIcon2}
                className="w-25 img-fluid"
                alt="service icon"
              />
            </div>
            <div className="content mt-3">
              <h4>Web Development</h4>
              <p className="text-muted">
                Web development involves building and maintaining websites using
                coding languages like HTML, CSS, and JavaScript. Web developers focus
                on creating functional, responsive, and interactive web applications
                for users.
              </p>
              <a href="#" className="link">
                Read More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
