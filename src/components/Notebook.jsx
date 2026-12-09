
import React from "react";
import useNotebook from "../controllers/useNotebook";
import JournalPage from "./JournalPage";
import SpiralBinding from "./SpiralBinding";

function Notebook({ pages }) {
  const {
    currentPage,
    nextPage,
    previousPage,
  } = useNotebook(pages.length);

  return (
    <div className="notebook">
      <SpiralBinding />
      <JournalPage page={pages[currentPage]} />

      <div className="notebook-controls">
        <button
          onClick={previousPage}
          disabled={currentPage === 0}
        >
          Previous
        </button>

        <span>
          Page {currentPage + 1} of {pages.length}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === pages.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Notebook;
