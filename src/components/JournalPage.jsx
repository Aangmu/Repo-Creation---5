
import React from "react";

function JournalPage({ page }) {
  if (!page) {
    return <div className="journal-page">No page available.</div>;
  }

  return (
    <article className="journal-page">
      <span className="page-label">{page.label}</span>

      <h2>{page.title}</h2>

      <div className="page-content">
        {page.content}
      </div>
    </article>
  );
}

export default JournalPage;
