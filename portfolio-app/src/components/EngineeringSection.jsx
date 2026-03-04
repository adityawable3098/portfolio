import React from "react";
import "./SchoolSection.css";
import engImg from "../assets/engineering.jpg"; // add your college image

const EngineeringSection = () => {
  return (
    <section className="school-section">
      <div className="school-container">

        {/* Left Image */}
        <div className="school-image">
          <img src={engImg} alt="SVPM College of Engineering" />
        </div>

        {/* Right Information */}
        <div className="school-info">
          <h2>Bachelor of Engineering</h2>

          <p>
            I completed my <strong>Bachelor of Engineering</strong> from 
            <strong> SVPM College of Engineering, Malegaon BK</strong>.
            During my engineering journey, I gained strong knowledge in
            computer science concepts, programming, and modern web technologies.
          </p>

          <p>
            My academic experience helped me develop analytical thinking,
            problem-solving abilities, and practical technical skills required
            in the software development field.
          </p>

          <p>
            I graduated with a <strong>7.13 CGPA (First Class)</strong>,
            demonstrating consistent academic performance and dedication
            toward learning new technologies.
          </p>

          <p>
            Throughout my engineering studies, I worked on several technical
            projects and continuously improved my programming skills in areas
            such as web development, software design, and problem solving.
          </p>

        </div>

      </div>
    </section>
  );
};

export default EngineeringSection;