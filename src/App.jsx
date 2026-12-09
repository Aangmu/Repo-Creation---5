
import React, { useState } from "react";
import Home from "./views/Home";
import Notebook from "./components/Notebook";
import { portfolioData } from "./models/portfolioData";

const pages = [
  {
    label: "01 — Introduction",
    title: portfolioData.about.heading,
    content: (
      <>
        <img
          src={portfolioData.personal.profileImage}
          alt={portfolioData.personal.name}
          className="profile-image"
        />
        <p>{portfolioData.about.description}</p>
      </>
    ),
  },

  {
    label: "02 — Education",
    title: "My Academic Journey",
    content: (
      <div>
        {portfolioData.education.map((item, index) => (
          <section key={index}>
            <h3>{item.qualification}</h3>
            <p>{item.institution}</p>
            <p>{item.location}</p>
            <p>{item.duration}</p>
          </section>
        ))}
      </div>
    ),
  },

  {
    label: "03 — Skills",
    title: "Technical Skills",
    content: (
      <div>
        {Object.entries(portfolioData.skills).map(([category, items]) => (
          <section key={category}>
            <h3>{category.replace(/([A-Z])/g, " $1")}</h3>
            <ul>
              {items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    ),
  },

  {
    label: "04 — Projects",
    title: "Things I've Built",
    content: (
      <div>
        {portfolioData.projects.map((project, index) => (
          <section key={index}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p>Technology: {project.technology.join(", ")}</p>
          </section>
        ))}
      </div>
    ),
  },

  {
    label: "05 — Experience",
    title: "Professional Experience",
    content: (
      <div>
        {portfolioData.experience.map((job, index) => (
          <section key={index}>
            <h3>{job.position}</h3>
            <p>{job.company}</p>
            <p>{job.duration}</p>
            <p>{job.description}</p>
          </section>
        ))}
      </div>
    ),
  },

  {
    label: "06 — Certifications",
    title: "Learning & Certifications",
    content: (
      <div>
        {portfolioData.certifications.map((cert, index) => (
          <section key={index}>
            <h3>{cert.name}</h3>
            <p>{cert.provider}</p>
            <p>{cert.status}</p>
          </section>
        ))}
      </div>
    ),
  },

  {
    label: "07 — Coursework",
    title: "What I've Studied",
    content: (
      <ul>
        {portfolioData.coursework.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    ),
  },

  {
    label: "08 — Beyond Technology",
    title: "Soft Skills",
    content: (
      <ul>
        {portfolioData.softSkills.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    ),
  },

  {
    label: "09 — Contact",
    title: "Let's Connect",
    content: (
      <div>
        <p>{portfolioData.personal.name}</p>
        <p>{portfolioData.personal.title}</p>
        <p>{portfolioData.personal.location}</p>
        <p>
          Email:{" "}
          <a href={`mailto:${portfolioData.personal.email}`}>
            {portfolioData.personal.email}
          </a>
        </p>
        <a
          href={portfolioData.personal.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn Profile
        </a>
      </div>
    ),
  },
];

function App() {
  const [isOpen, setIsOpen] = useState(false);

  function handleOpen() {
    setIsOpen(true);
  }

  return (
    <>
      {!isOpen ? (
        <Home onOpen={handleOpen} />
      ) : (
        <>
          <Notebook pages={pages} />

          <button onClick={() => setIsOpen(false)}>
            Close Journal
          </button>
        </>
      )}
    </>
  );
}

export default App;
