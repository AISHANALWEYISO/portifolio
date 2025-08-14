// src/pages/Skills.js
import React from "react";
import "../styles/skill.css";

const Skills = () => {
  // Optional: define your skills with levels
  const skills = [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "HTML & CSS", level: 95 },
    { name: "Bootstrap", level: 80 },
    { name: "Git & GitHub", level: 85 },
  ];

  return (
    <div className="skills-container">
      <h1>My Skills</h1>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill.name}</h3>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <span>{skill.level}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
