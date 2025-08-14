// src/pages/Home.js
import React from "react";
import { Typewriter } from "react-simple-typewriter";
import profilePic from "../images/profile.jpg";
import "../styles/home.css";

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <h1 className="typewriter">
            <Typewriter
              words={["Hi, I'm Aisha Nalweyiso", "Frontend Developer", "React Enthusiast"]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h1>
        </div>

        <div className="hero-image">
          <img src={profilePic} alt="Aisha Nalweyiso" />
        </div>
      </section>

      {/* Info Box */}
      <section className="info-box">
        <p>
          I specialize in building responsive, modern, and visually appealing web applications. I love crafting interactive UIs with React and bringing creative designs to life using HTML, CSS, and Bootstrap. My goal is to create digital experiences that are not only functional but also delightful to users.
        </p>
        <p>
          When I'm not coding, I explore design trends, experiment with graphics, and work on personal projects to enhance my skills in Python and creative development.
        </p>
      </section>

      {/* Skill Cards Section */}
      <section className="cards">
        <div className="card react">
          <h3>React</h3>
          <p>Builds interactive UIs and single-page applications efficiently.</p>
        </div>
        <div className="card js">
          <h3>JavaScript</h3>
          <p>Powerful scripting language for dynamic and responsive web pages.</p>
        </div>
        <div className="card htmlcss">
          <h3>HTML & CSS</h3>
          <p>Structure and style beautiful and semantic web pages.</p>
        </div>
        <div className="card bootstrap">
          <h3>Bootstrap</h3>
          <p>Responsive design framework for mobile-first websites.</p>
        </div>
        <div className="card git">
          <h3>Git & GitHub</h3>
          <p>Version control and collaboration on software projects.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
