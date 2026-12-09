
import React from "react";

function About({ personal, about }) {
  return (
    <div className="about-page">

      <div className="about-profile">
        <img
          src={personal.profileImage}
          alt={personal.name}
          className="profile-image"
        />

        <h3>{personal.name}</h3>
        <p className="about-role">{personal.title}</p>
        <p className="about-location">{personal.location}</p>
      </div>

      <div className="about-description">
        <h3>{about.heading}</h3>
        <p>{about.description}</p>
      </div>

    </div>
  );
}

export default About;
