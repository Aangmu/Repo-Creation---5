
import React from "react";

function Education({ education }) {
  return (
    <div className="education-page">
      <p className="education-intro">
        Every step of my academic journey has helped me
        develop new knowledge, skills and perspectives.
      </p>

      <div className="education-timeline">
        {education.map((item, index) => (
          <article className="education-item" key={index}>
            <span className="education-number">
              0{index + 1}
            </span>

            <div className="education-details">
              <h3>{item.qualification}</h3>
              <h4>{item.institution}</h4>
              <p>{item.location}</p>
              <span className="education-duration">
                {item.duration}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Education;
