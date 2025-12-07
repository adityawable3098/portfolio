import React from "react";
import resumeFile from "../assets/Aditya_Vijay_Wable_Resume.pdf"; // ✅ Make sure your resume is placed in /src/assets

const About = () => {
  return (
    <section className="skill mt-5 py-5" id="about">
      <div className="container mt-5">
        <div className="row justify-content-evenly">
          {/* ===== Left Column: Skills with Circular Progress ===== */}
          <div
            className="col-10 col-md-5 skill-with-progress"
            data-aos="slide-right"
          >
            <div className="row justify-content-evenly">
              {/* HTML & CSS */}
              <div className="col-10 col-md-6">
                <div className="progress-card ms-3 ms-md-0">
                  <div className="circular-progress html-css">
                    <span className="progress-value html-progress">0%</span>
                  </div>
                  <br />
                  <span className="text">HTML & CSS</span>
                </div>
              </div>

              {/* JavaScript */}
              <div className="col-10 col-md-6 mt-4 mt-md-0">
                <div className="progress-card ms-3 ms-md-0">
                  <div className="circular-progress javascript">
                    <span className="progress-value javascript-progress">0%</span>
                  </div>
                  <br />
                  <span className="text">JavaScript</span>
                </div>
              </div>
            </div>

            {/* Next Row */}
            <div className="row justify-content-evenly mt-4">
              {/* SQL */}
              <div className="col-10 col-md-6">
                <div className="progress-card ms-3 ms-md-0">
                  <div className="circular-progress sql">
                    <span className="progress-value sql-progress">0%</span>
                  </div>
                  <br />
                  <span className="text">SQL</span>
                </div>
              </div>

              {/* ReactJS */}
              <div className="col-10 col-md-6 mt-4 mt-md-0">
                <div className="progress-card ms-3 ms-md-0">
                  <div className="circular-progress reactjs">
                    <span className="progress-value reactjs-progress">0%</span>
                  </div>
                  <br />
                  <span className="text">ReactJS</span>
                </div>
              </div>
            </div>
            {/* Spring-Boot */}
            {/* Row 3 */}
            <div className="row justify-content-evenly mt-4">
                <div className="col-10 col-md-6">
                  <div className="progress-card ms-3 ms-md-0">
                    <div className="circular-progress springboot ">
                      <span className="progress-value springboot-progress">0%</span>
                    </div>
                     <br />
                      <span className="text">Spring Boot</span>
                  </div>
                 </div>
              </div>
          </div>

          {/* ===== Right Column: About / Resume Details ===== */}
          <div className="col-10 col-md-5 skill-detail" data-aos="slide-left">
            <div className="heading mt-5 mt-md-3">
              <small>My Resume</small>
              <h3>Coding Enthusiast | Building Digital Experiences</h3>
              <p className="text-muted">
                💡 Actively open to internship and full-time job opportunities in web
                development and software engineering — ready to learn, adapt, and make
                a difference.
              </p>
              <p className="text-muted">
                I've worked on projects involving web development and software
                engineering, focusing on learning new technologies and delivering
                impactful results.
              </p>

              {/* Download CV Button */}
              <a
                href={resumeFile}
                download="Aditya_Vijay_Wable_Resume"
                className="c-btn h-btn mt-3 py-3 px-5 rounded-pill d-inline-block"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    
    </section>
    
    
  );
};

export default About;
