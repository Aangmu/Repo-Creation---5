
import React from "react";

function Navigation({ pages, currentPage, onNavigate }) {
  return (
    <nav className="journal-navigation">
      <h3>Table of Contents</h3>

      <ul>
        {pages.map((page, index) => (
          <li key={index}>
            <button
              className={currentPage === index ? "active" : ""}
              onClick={() => onNavigate(index)}
            >
              <span>{page.label}</span>
              <span>{page.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
