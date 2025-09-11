// src/pages/Projects.js
import React from "react";
import "../styles/project.css";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "YuccaConsult.com — Current Portfolio & Consulting Site",
      description:
        "The very website you're viewing right now! Built with React, responsive design, smooth animations, and modular components. Acts as my personal brand hub and client showcase.",
      tech: ["React", "CSS3", "JavaScript", "Responsive Design", "React Router"],
      image: "https://via.placeholder.com/600x400/f7f5ff/6b46c1?text=YuccaConsult.com",
      liveLink: "https://yuccaconsult.com",
      codeLink: "#", // Replace with GitHub if public
      featured: true,
    },
    {
      id: 2,
      title: "EcoCart — Sustainable Shopping App",
      description:
        "A React-based e-commerce platform focused on eco-friendly products. Features product filtering, cart management, and Stripe checkout integration.",
      tech: ["React", "Context API", "Stripe", "CSS Modules", "Firebase"],
      image: "https://via.placeholder.com/600x400/e0f7fa/00796b?text=EcoCart+App",
      liveLink: "#",
      codeLink: "#",
    },
    {
      id: 3,
      title: "Weatherly — Real-time Weather Dashboard",
      description:
        "Beautiful, animated weather app using OpenWeather API. Toggle between cities, view 5-day forecasts, and enjoy smooth transitions.",
      tech: ["React", "REST API", "CSS Animations", "Axios", "Hooks"],
      image: "https://via.placeholder.com/600x400/fff3e0/ef6c00?text=Weatherly+App",
      liveLink: "#",
      codeLink: "#",
    },
    {
      id: 4,
      title: "TaskFlow — Productivity Dashboard",
      description:
        "Drag-and-drop task manager with priority tagging, due dates, and local storage persistence. Built for personal productivity and team workflows.",
      tech: ["React", "Drag & Drop API", "LocalStorage", "SCSS", "Material UI"],
      image: "https://via.placeholder.com/600x400/f3e5f5/7b1fa2?text=TaskFlow+Dashboard",
      liveLink: "#",
      codeLink: "#",
    },
    {
      id: 5,
      title: "DevBites — Coding Blog & Resource Hub",
      description:
        "A Next.js blog for developers featuring tutorials, cheat sheets, and curated tools. Integrated with Markdown and syntax highlighting.",
      tech: ["Next.js", "Markdown", "Prism.js", "Tailwind CSS", "Vercel"],
      image: "https://via.placeholder.com/600x400/e8f5e8/2e7d32?text=DevBites+Blog",
      liveLink: "#",
      codeLink: "#",
    },
    {
      id: 6,
      title: "FitTrack — Fitness Tracker Web App",
      description:
        "Track workouts, set goals, and visualize progress with charts. Syncs with local storage and includes motivational UI micro-interactions.",
      tech: ["React", "Chart.js", "CSS Animations", "Local Storage", "Responsive UI"],
      image: "https://via.placeholder.com/600x400/fce4ec/ad1457?text=FitTrack+App",
      liveLink: "#",
      codeLink: "#",
    },
  ];

  return (
    <div className="projects-container">
      {/* Hero Section */}
      <section className="projects-hero">
        <h1>My Projects 🚀</h1>
        <p>
          Here’s a glimpse of what I’ve built — from personal experiments to full client projects.
          <br />
          Each one taught me something new and pushed my skills further.
        </p>
      </section>

      {/* Projects Grid */}
      <section className="projects-grid">
        {projects.map((project) => (
          <div className={`project-card ${project.featured ? "featured" : ""}`} key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              {project.featured && (
                <div className="featured-badge">✨ Featured</div>
              )}
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-live"
                >
                  👁️ Live Demo
                </a>
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-code"
                >
                  💻 Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="projects-cta">
        <h2>Want to See More or Collaborate? 💡</h2>
        <p>
          I’m always working on new projects, experiments, and freelance work.
          <br />
          Let’s build something amazing together.
        </p>
       <a
  href="mailto:nalweyisoa22@gmail.com?subject=Hello from your Portfolio!&body=Hi Aisha, I visited your portfolio and would love to connect..."
  className="cta-button"
>
  📩 Email Me
</a>
      </section>
    </div>
  );
};

export default Projects;