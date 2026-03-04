import React from "react";
import "./SchoolSection.css";
import collegeImg from "../assets/collage12.jpg"; // add your 12th college image

const HigherSecondary = () => {
  return (
    <section className="school-bg">
      <div className="school-container">

        {/* Left Image */}
        <div className="school-image">
          <img src={collegeImg} alt="NMVP Panadare" />
        </div>

        {/* Right Information */}
        <div className="school-info">
          <h2>Higher Secondary Education</h2>

          <p>
            I completed my Higher Secondary Education from 
            <strong> NMVP College, Panadare</strong>. This phase of my
            academic journey played an important role in strengthening my
            analytical and problem-solving abilities.
          </p>

          <p>
            During this period, I focused on developing a strong foundation
            in core subjects while also improving my critical thinking and
            logical reasoning skills.
          </p>

          <p>
            I successfully completed my Higher Secondary education with
            <strong> 76% marks</strong>, which further motivated me to pursue
            higher studies in the field of engineering and technology.
          </p>

          <p>
            My experience at NMVP Panadare helped me gain academic discipline,
            confidence, and a clearer vision toward building my career in the
            technology and software development domain.
          </p>

        </div>

      </div>
    </section>
  );
};

export default HigherSecondary;