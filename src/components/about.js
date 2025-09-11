// src/pages/About.js
import React from "react";
import profilePic from "../images/profile.jpg";
import "../styles/about.css";

const About = () => {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
       
        <p>Hey, I’m Aisha — Nice to Meet You!</p>
      </section>

      {/* My Story / Coding Journey */}
      <section className="story-section">
        <div className="story-image">
          <img src={profilePic} alt="Aisha Nalweyiso" />
        </div>
        <div className="story-content">
          <h2>My Coding Journey</h2>
          <p>
            I still remember the first time I wrote a line of code that actually worked — it was a simple “Hello, World!” in JavaScript, but to me, it felt like magic. ✨ That moment sparked a curiosity that quickly turned into passion.
          </p>
          <p>
            Since then, I’ve dived deep into the world of frontend development — mastering React, exploring APIs, and falling in love with the art of building beautiful, responsive interfaces. Every bug fixed, every component built, every project shipped has taught me something new.
          </p>
          <p>
            I’m self-taught, fiercely curious, and driven by the joy of creating something from nothing. Whether it’s a sleek UI animation or a complex state management system — I love the challenge and the satisfaction of seeing it come to life.
          </p>
        </div>
      </section>

      {/* My Strengths */}
      <section className="strengths-section">
        <h2>What I Bring to the Table 💪</h2>
        <div className="strengths-grid">
          <div className="strength-card">
            <h3>🧩 Problem Solver</h3>
            <p>I don’t just write code — I solve real user problems with clean, scalable solutions.</p>
          </div>
          <div className="strength-card">
            <h3>🎨 UI/UX Sensibility</h3>
            <p>I care deeply about how things look, feel, and respond. Beautiful design + smooth interaction = happy users.</p>
          </div>
          <div className="strength-card">
            <h3>⚡ Fast Learner</h3>
            <p>New framework? New tool? I’m already Googling, experimenting, and building with it.</p>
          </div>
          <div className="strength-card">
            <h3>🤝 Team Player</h3>
            <p>I thrive in collaborative environments — communicating clearly, sharing knowledge, and lifting others up.</p>
          </div>
        </div>
      </section>

      {/* My Motivation */}
      <section className="motivation-section">
        <div className="motivation-content">
          <h2>Why I Code 🚀</h2>
          <p>
            I’m motivated by impact. I want to build things that make people’s lives easier, more joyful, or more empowered. Whether it’s a small animation that delights a user or an app that helps someone learn a new skill — that’s what keeps me coding late into the night.
          </p>
          <p>
            I’m also deeply inspired by the tech community — especially women and underrepresented voices in tech. I code not just for myself, but to pave the way for others who look like me. Representation matters, and I’m proud to be part of the change.
          </p>
          <blockquote>
            “Code is my canvas. Logic is my brush. Creativity? That’s the soul behind it all.”
          </blockquote>
        </div>
      </section>

      {/* My Skills */}
      <section className="skills-section">
        <h2>My Toolkit 🛠️</h2>
        <div className="skills-container">
          {[
            { name: "React", level: "Advanced", color: "#61dafb" },
            { name: "JavaScript", level: "Advanced", color: "#f7df1e" },
            { name: "HTML & CSS", level: "Advanced", color: "#e34c26" },
            { name: "Bootstrap", level: "Proficient", color: "#7952b3" },
            { name: "Git & GitHub", level: "Proficient", color: "#f34f29" },
            { name: "Python", level: "Learning", color: "#3776ab" },
            { name: "Responsive Design", level: "Advanced", color: "#4ade80" },
            { name: "API Integration", level: "Proficient", color: "#8b5cf6" },
          ].map((skill, index) => (
            <div className="skill-item" key={index}>
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-level">{skill.level}</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{
                    width: skill.level === "Advanced" ? "90%" : skill.level === "Proficient" ? "70%" : "50%",
                    backgroundColor: skill.color,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* My Hobbies / What I Do */}
      <section className="hobbies-section">
        <h2>When I’m Not Coding 🎨☕📚</h2>
        <div className="hobbies-grid">
          <div className="hobby-card">
            <div className="hobby-icon">🎨</div>
            <h3>Design & Aesthetics</h3>
            <p>Exploring Figma, collecting color palettes, and obsessing over typography and micro-interactions.</p>
          </div>
          <div className="hobby-card">
            <div className="hobby-icon">📖</div>
            <h3>Reading & Learning</h3>
            <p>Dev blogs, design psychology, Python tutorials — my browser tabs are always full!</p>
          </div>
          <div className="hobby-card">
            <div className="hobby-icon">🎧</div>
            <h3>Music & Vibes</h3>
            <p>Coding to lo-fi, Disney OSTs, or Afrobeat. Yes, I have playlists for every mood.</p>
          </div>
          <div className="hobby-card">
            <div className="hobby-icon">🌍</div>
            <h3>Community & Mentorship</h3>
            <p>I love helping beginners, sharing resources, and cheering others on in their dev journey.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Let’s Create Something Amazing Together 💜</h2>
        <p>
          Whether you’re looking for a developer, a collaborator, or just want to chat about code, design, or your favorite playlist — I’m here for it.
        </p>
        <a href="#contact" className="cta-button">Reach Out →</a>
      </section>
    </div>
  );
};

export default About;