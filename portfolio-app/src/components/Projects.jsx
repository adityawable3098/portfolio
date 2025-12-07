import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import portfolioImg from "../assets/Portfolio.png"; 
import pharmaImg from "../assets/PharmaSupplyChain.png";
import milkImg from "../assets/1.png";
const Projects = () => {
  const [filter, setFilter] = useState("all");

  const projects = [

    {
      id: 1,
      title: "Pharma Supply Chain",
      img: pharmaImg,
      category: "app",
      tech: ["HTML & CSS", "JavaScript", "Flutter","React Native","Dart","java","App"],
    },
    {
      id: 2,
      title: "Personal Portfolio",
      img: portfolioImg,
      category: "app",
      tech: ["HTML & CSS","Tailwind" ,"JavaScript", "React","Bootstrap", "App"],
    },
    {
      id: 3,
      title: "Dairy Management System",
      img: milkImg,
      category: "app",
      tech: ["CSS","BootStrap", "JavaScript","React.js","SpringBoot","MySql", "App"],
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section className="projects" id="projects">
      <div className="heading text-center pt-5">
        <small>Creative Work</small>
        <h3>Check My Projects</h3>
      </div>

      {/* Filter Buttons */}
      <div id="myBtnContainer" className="text-center mt-4">
        {["all", "webapp", "website", "game", "app"].map((type) => (
          <button
            key={type}
            className={`filter-item btn mx-2 ${
              filter === type ? "btn-dark" : "btn-outline-dark"
            }`}
            onClick={() => setFilter(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="portfolio-body mt-4 py-5">
        <div className="container">
          <div className="row justify-content-evenly">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="post col-md-4 col-10 mt-4"
                data-aos="fade-up"
              >
                <div className="card">
                  <img
                    src={project.img}
                    className="card-img-top"
                    alt={project.title}
                  />
                  <div className="card-body text-center">
                    <h4 className="card-title">{project.title}</h4>
                    {project.tech.map((t, index) => (
                      <span
                        key={index}
                        className="badge bg-secondary badge-pill me-1 mb-2"
                      >
                        {t}
                      </span>
                    ))}
                    <br />
                    <a href="#" className="read-more-btn link">
                      Read More
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
