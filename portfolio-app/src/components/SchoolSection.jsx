import React from "react";
import "./SchoolSection.css";
import schoolImg from "../assets/school.jpg";

const SchoolSection = () => {
  return (
    <section className="school-section">
      <div className="school-container">

        {/* Left Image */}
        <div className="school-image">
          <img src={schoolImg} alt="SVPM School" />
        </div>

        {/* Right Information */}
        <div className="school-info">
          <h2>Secondary Education</h2>

          <p>
            I completed my secondary education at <strong>SVPM English Medium
            School, Malegaon BK</strong>. My school years played a significant
            role in shaping my academic foundation and developing my interest
            in technology and problem solving.
          </p>

          <p>
            During my schooling, I actively participated in various academic
            and extracurricular activities that helped me improve my
            communication, teamwork, and analytical thinking skills.
          </p>

          <p>
            I successfully completed my secondary education with
            <strong> 66% percentage</strong>, which strengthened my motivation to
            pursue higher education in the field of engineering and technology.
          </p>

          <p>
            My school provided a supportive learning environment that helped me
            build discipline, curiosity for learning, and the confidence to
            pursue my career goals in the field of software development.
          </p>

        </div>

      </div>
    </section>
  );
};

export default SchoolSection;