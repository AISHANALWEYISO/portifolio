// src/pages/About.js
import React from "react";
import profilePic from "../images/aisha.jpg"; // replace with your image
import storyPic from "../images/career expo.jpg"; // example images
import strengthsPic from "../images/profile.jpg";
import hobbiesPic from "../images/career expo.jpg";
import { FaTwitter, FaLinkedin, FaFacebook, FaTiktok } from "react-icons/fa";
import "../styles/about.css";

const About = () => {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-image">
          <img src={profilePic} alt="Aisha Nalweyiso" />
        </div>
        <div className="about-text">
          <h1>About Me</h1>
          <p>
            Hello! I'm Aisha Nalweyiso, a passionate frontend developer with a focus on building
            responsive, user-friendly web applications. I love turning ideas into functional
            and visually appealing websites.
          </p>
        </div>
      </section>

      {/* Story Card */}
      <section className="about-cards">
        <div className="card">
          <div className="card-image">
            <img src={storyPic} alt="My Story" />
          </div>
          <div className="card-text">
            <h2>My Story</h2>
            <p>
              I started my journey in web development during my studies and quickly discovered a
              love for creating interactive, modern web applications. My curiosity and persistence
              drive me to continuously learn and improve my skills.
            </p>
          </div>
        </div>

        {/* Strengths & Motivation Card */}
        <div className="card">
          <div className="card-image">
            <img src={strengthsPic} alt="Strengths" />
          </div>
          <div className="card-text">
            <h2>Strengths & Motivation</h2>
            <p>
              My strengths include problem-solving, attention to detail, and creativity. I'm
              motivated by building applications that improve user experiences and solving real-world
              challenges with technology.
            </p>
          </div>
        </div>

        {/* Interests & Hobbies Card */}
        <div className="card">
          <div className="card-image">
            <img src={hobbiesPic} alt="Hobbies" />
          </div>
          <div className="card-text">
            <h2>Interests & Hobbies</h2>
            <p>
              I enjoy exploring design trends, experimenting with graphics, reading tech blogs, and
              contributing to open-source projects. Outside tech, I love photography and music.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="about-skills">
        <h2>My Skills</h2>
        <div className="skills-list">
          <div className="skill-card">React</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">HTML & CSS</div>
          <div className="skill-card">Bootstrap</div>
          <div className="skill-card">Git & GitHub</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">Figma / Design</div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="about-socials">
        <h2>Connect with Me</h2>
        <div className="social-icons">
          <a href="https://twitter.com/" target="_blank" rel="noreferrer"><FaTwitter /></a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://facebook.com/" target="_blank" rel="noreferrer"><FaFacebook /></a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer"><FaTiktok /></a>
        </div>
      </section>

    </div>
  );
};

export default About;
