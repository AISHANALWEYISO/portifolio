
import React, { useState, useEffect } from "react";
import { Typewriter } from "react-simple-typewriter";
import { Link, useNavigate } from "react-router-dom";
import profilePic from "../images/profile.jpg";
import "../styles/home.css";

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false); // Close menu after click (mobile)
  };

  const downloadCV = () => {
    // Replace with your actual CV file path
    const cvUrl = "/cv/Aisha_Nalweyiso_CV.pdf";
    const link = document.createElement("a");
    link.href = cvUrl;
    link.download = "Aisha_Nalweyiso_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (menuOpen) setMenuOpen(false);
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [menuOpen]);

  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-brand" onClick={() => scrollToSection("hero")}>
          Aisha N.
        </div>
        <div className={`nav-menu ${menuOpen ? "active" : ""}`} onClick={(e) => e.stopPropagation()}>
          <Link to="#" onClick={() => scrollToSection("hero")}>Home</Link>
          <Link to="#" onClick={() => scrollToSection("about")}>About Me</Link>
          <Link to="#" onClick={() => scrollToSection("skills")}>Skills</Link>
          <Link to="#" onClick={() => scrollToSection("projects")}>Projects</Link>
          <Link to="#" onClick={() => scrollToSection("contact")}>Contact</Link>
          <button className="btn-download" onClick={downloadCV}>
            📄 Download CV
          </button>
        </div>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="hero-left">
          <h1 className="typewriter-title">
            <span className="greeting">Hello, I'm</span>
            <br />
            <Typewriter
              words={["Aisha Nalweyiso", "Frontend & API Developer", "React Enthusiast", "UI/UX Explorer"]}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={80}
              deleteSpeed={60}
              delaySpeed={2000}
            />
          </h1>
          <p className="hero-subtitle">
            "Designing user-friendly, flexible and responsive websites — step by step."
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollToSection("projects")}>
              View My Work
            </button>
            <button className="btn-secondary" onClick={() => scrollToSection("contact")}>
              Let’s Connect
            </button>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-wrapper">
            <img src={profilePic} alt="Aisha Nalweyiso" className="profile-pic" />
            <div className="image-glow"></div>
          </div>
        </div>
      </section>

      {/* About Section — Combined "Who I Am" + "What I Do" */}
      <section id="about" className="info-section">
        <h2 className="section-title">✨ About Me</h2>
        <div className="info-grid">
          <div className="info-card">
            <h3>Who I Am</h3>
            <p>
              I’m a passionate frontend developer who thrives at the intersection of code and creativity. I build responsive, modern web applications with React, breathe life into designs with CSS animations, and ensure seamless user experiences through clean APIs.
            </p>
            <p>
              I believe great software isn’t just functional — it’s delightful, accessible, and tells a story. Every pixel matters, and every interaction should feel intentional.
            </p>
          </div>

          <div className="info-card">
            <h3>What I Do</h3>
            <ul className="info-list">
              <li>⚡ Build dynamic SPAs with React & modern hooks</li>
              <li>🎨 Style interfaces with CSS3, Sass, and Bootstrap</li>
              <li>🔌 Connect frontends to backends via RESTful APIs</li>
              <li>🌱 Constantly learning: Python, design systems, animations</li>
              <li>💡 Turning ideas into pixel-perfect, user-friendly realities</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <h2 className="section-title">🛠️ My Toolkit</h2>
        <div className="skills-grid">
          {[
            { title: "React", desc: "Building interactive UIs with hooks, context, and state management.", icon: "⚛️" },
            { title: "JavaScript", desc: "Bringing logic and dynamism to every web experience.", icon: "🧠" },
            { title: "HTML & CSS", desc: "Semantic structure and stunning visual styling.", icon: "🎨" },
            { title: "Bootstrap", desc: "Rapid responsive layouts with mobile-first philosophy.", icon: "📱" },
            { title: "Git & GitHub", desc: "Collaborative version control and open-source contribution.", icon: "🐙" },
            { title: "Python", desc: "Exploring backend logic, automation, and creative scripting.", icon: "🐍" }
          ].map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <h2 className="section-title">🚀 Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image-placeholder">
              {/* Replace with actual screenshot or graphic from yuccaconsult.com */}
              <div className="placeholder-text">YuccaConsult Website</div>
            </div>
            <h3>YuccaConsult.com</h3>
            <p>Designed and developed a responsive business consulting website with React and modern CSS.</p>
            <a href="https://yuccaconsult.com" target="_blank" rel="noopener noreferrer" className="btn-outline">
              View Live →
            </a>
          </div>

          <div className="project-card">
            <div className="project-image-placeholder">
              <div className="placeholder-text">Project 2</div>
            </div>
            <h3>E-Commerce Dashboard</h3>
            <p>Built with React, Chart.js, and REST API integration for real-time analytics.</p>
            <button className="btn-outline">View Project →</button>
          </div>

          <div className="project-card">
            <div className="project-image-placeholder">
              <div className="placeholder-text">Project 3</div>
            </div>
            <h3>Task Manager App</h3>
            <p>Drag-and-drop task organizer with local storage and dark mode toggle.</p>
            <button className="btn-outline">View Project →</button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <h2 className="section-title">📩 Let’s Connect</h2>
        <p className="contact-subtitle">
          Have a project in mind? Want to collaborate or just say hi? I’d love to hear from you!
        </p>
        <div className="contact-buttons">
          <a href="mailto:aisha@example.com" className="btn-primary">✉️ Email Me</a>
          <a href="https://linkedin.com/in/aisha-nalweyiso" target="_blank" rel="noopener noreferrer" className="btn-secondary">🔗 LinkedIn</a>
          <a href="https://github.com/aisha-dev" target="_blank" rel="noopener noreferrer" className="btn-secondary">🐙 GitHub</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Aisha Nalweyiso. Built with ❤️ and React.</p>
      </footer>
    </div>
  );
};

export default Home;