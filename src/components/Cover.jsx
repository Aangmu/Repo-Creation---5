
import React from "react";
import { portfolioData } from "../models/portfolioData";

function Cover({ onOpen }) {
  return (
    <section className="cover-container">

      <div className="cover">

        <div className="cover-decoration">
          <span> A PERSONAL JOURNAL </span>
        </div>

        <div className="cover-content">

          <div className="cover-line"></div>

          <h1>
            {portfolioData.personal.name}
          </h1>

          <p>
            {portfolioData.personal.title}
          </p>

          <div className="cover-bottom">
            <span>LEARN · CREATE · GROW</span>
            <span>2026</span>
          </div>

        </div>
      </div>

      <button
        className="open-button"
        onClick={onOpen}
      >
        Open Journal →
      </button>

    </section>
  );
}

export default Cover;
