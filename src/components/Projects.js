import React, { useState } from 'react';

import project1 from '../images/project1.png';
import project2 from '../images/project2.png';
import project3 from '../images/project3.png';
import illustration from '../images/illustration.png';

const projectsData = {
  1: [
    { 
      id: 1, 
      title: "Project 1", 
      desc: "A Project using bootstrap", 
      image: project1 
    },
    { 
      id: 2, 
      title: "CapCom Store", 
      desc: "Online Store HTML & CSS3 Design and JS", 
      image: project2 
    },
    { 
      id: 3, 
      title: "Steam Store", 
      desc: "Modern Website Using CSS and HTML", 
      image: project3 
    }
  ],
  2: [],
  3: []
};

const Projects = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="section-header">
          <h2>My Projects</h2>
          <p>My name is Ahmed, I live in Assiut, These are some of my projects.</p>
        </div>

        <div className="tabs">
          <button 
            className={`tab ${activeTab === 1 ? 'active' : ''}`}
            onClick={() => setActiveTab(1)}
          >
            1st Section
          </button>
          <button 
            className={`tab ${activeTab === 2 ? 'active' : ''}`}
            onClick={() => setActiveTab(2)}
          >
            2nd Section
          </button>
          <button 
            className={`tab ${activeTab === 3 ? 'active' : ''}`}
            onClick={() => setActiveTab(3)}
          >
            3rd Section
          </button>
        </div>

        <div className="projects-grid">
          {projectsData[activeTab].map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {(activeTab === 2 || activeTab === 3) && (
          <>
            <div className="get-in-touch">
              <div className="get-in-touch-container">
                <div className="illustration-side">
                  <img 
                    src={illustration}
                    alt="Get In Touch" 
                    className="touch-illustration"
                  />
                </div>

                <div className="form-side">
                  <h2>Get In Touch</h2>
                  <div className="form-row">
                    <input type="text" placeholder="First Name" />
                    <input type="text" placeholder="Last Name" />
                  </div>
                  <div className="form-row">
                    <input type="email" placeholder="Email Address" />
                    <input type="tel" placeholder="Phone No." />
                  </div>
                  <textarea placeholder="Message" rows="5"></textarea>
                  <button className="send-btn">Send</button>
                </div>
              </div>
            </div>

            
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;