import React from "react";
import "./SchoolSection.css";
import trainingImg from "../assets/cybersuccess_logo.jpg"; // add institute image

const TrainingSection = () => {
  return (
    <section className="school-bg">
      <div className="school-container">

        {/* Left Image */}
        <div className="school-image">
          <img src={trainingImg} alt="Cyber Success Pune" />
        </div>

        {/* Right Information */}
        <div className="school-info">
          <h2>Java Full Stack Web Development Training</h2>

          <p>
            I successfully completed professional training in 
            <strong> Java Full Stack Web Development</strong> from 
            <strong> Cyber Success, Pune</strong>, a well-known institute
            for software development training.
          </p>

          <p>
            During this training program, I gained hands-on experience in
            building full-stack web applications using modern development
            technologies and industry best practices.
          </p>

          <p>
            The course covered both front-end and back-end development,
            helping me develop a strong understanding of the complete
            software development lifecycle.
          </p>

          <p>
            Through practical assignments and projects, I improved my skills
            in Java programming, web technologies, and database integration,
            preparing me for real-world software development roles.
          </p>

        </div>

      </div>
    </section>
  );
};

export default TrainingSection;