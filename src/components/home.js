// src/pages/Home.js
import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-router-dom";
import profilePic from "../images/profile.jpg";
import "../styles/home.css";

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section — Now with Gradient, Floating Animation & Glassmorphism */}
      <section className="hero">
        <div className="hero-left">
          <h1 className="typewriter-title">
            <span className="greeting">Hello, I'm</span>
            <br />
            <Typewriter
              words={["Aisha Nalweyiso", "Frontend & API Developer", "React Enthusiast", "UI/UX Explorer"]}
              loop={true}
              cursor
              cursorStyle=""
              typeSpeed={80}
              deleteSpeed={60}
              delaySpeed={2000}
            />
          </h1>
          <p className="hero-subtitle">
            "Designing user-friendly, flexible and responsive websites — step by step."
          </p>
          <div className="hero-buttons">
           <div className="hero-buttons">
       <Link to="/projects" className="btn-primary">
        View My Work
        </Link>
         <Link to="/contact" className="btn-secondary">
          Let’s Connect
          </Link>
          </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-wrapper">
            <img src={profilePic} alt="Aisha Nalweyiso" className="profile-pic" />
            <div className="image-glow"></div>
          </div>
        </div>
      </section>

      {/* Info Box — Split into Two Columns with Icons & Personality */}
      <section className="info-section">
        <div className="info-card">
          <h2>✨ Who I Am</h2>
          <p>
            I’m a passionate frontend developer who thrives at the intersection of code and creativity. I build responsive, modern web applications with React, breathe life into designs with CSS animations, and ensure seamless user experiences through clean APIs.
          </p>
          <p>
            I believe great software isn’t just functional — it’s delightful, accessible, and tells a story. Every pixel matters, and every interaction should feel intentional.
          </p>
        </div>

        <div className="info-card">
          <h2>🚀 What I Do</h2>
          <ul className="info-list">
            <li>⚡ Build dynamic SPAs with React & modern hooks</li>
            <li>🎨 Style interfaces with CSS3, Sass, and Bootstrap</li>
            <li>🔌 Connect frontends to backends via RESTful APIs</li>
            <li>🌱 Constantly learning: Python, design systems, animations</li>
            <li>💡 Turning ideas into pixel-perfect, user-friendly realities</li>
          </ul>
        </div>
      </section>

      {/* Skill Cards Section — Animated, Hover Effects, Icons */}
      <section className="skills-section">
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

      {/* Personal Touch Section — Optional but Recommended */}
      <section className="personal-section">
        <h2 className="section-title">🌻 Beyond the Code</h2>
        <div className="personal-grid">
          <div className="personal-item">
            <h3>🎨 Design Lover</h3>
            <p>I geek out over typography, color theory, and micro-interactions.</p>
          </div>
          <div className="personal-item">
            <h3>📚 Lifelong Learner</h3>
            <p>Currently diving into Python, animations, and accessibility best practices.</p>
          </div>
          <div className="personal-item">
            <h3>☕ Coffee + Code</h3>
            <p>My favorite combo for late-night debugging and creative breakthroughs.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
