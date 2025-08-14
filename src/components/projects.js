// src/pages/Projects.js
import React from "react";
import "../styles/project.css";

// Replace these with your actual project images
import webProject from "../images/fileform.png";
import graphicsProject from "../images/culture.jpg";
import pythonProject from "../images/career expo.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Personal Portfolio Website",
      category: "Web",
      description: "Responsive React website showcasing my skills and projects.",
      image: webProject,
      link: "https://github.com/yourusername/portfolio",
    },
    {
      title: "Brand Logo Design",
      category: "Graphics",
      description: "Creative logo design project using Adobe Illustrator.",
      image: graphicsProject,
      link: "#",
    },
    {
      title: "Data Analysis with Python",
      category: "Python",
      description: "Analyzed datasets and visualized insights using Python libraries.",
      image: pythonProject,
      link: "#",
    },
    {
      title: "E-commerce Website",
      category: "Web",
      description: "Full-stack e-commerce application built with React and Flask.",
      image: webProject,
      link: "#",
    },
    {
      title: "Social Media Graphics",
      category: "Graphics",
      description: "Designed eye-catching social media posts and banners.",
      image: graphicsProject,
      link: "#",
    },
  ];

  return (
    <div className="projects-container">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p className="category">{project.category}</p>
              <p>{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Me Button */}
      <div className="contact-button">
        <a
          href="mailto:nalweyisoa22@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Aisha,"
          className="btn"
        >
          Email Me
        </a>
      </div>
    </div>
  );
};

export default Projects;
