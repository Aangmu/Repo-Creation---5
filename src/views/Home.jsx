
import React from "react";
import Header from "../components/Header";
import Cover from "../components/Cover";

function Home({ onOpen }) {
  return (
    <main className="portfolio">

      <Header />

      <section className="introduction">
        <span>A LITTLE BOOK OF MY JOURNEY</span>

        <h2>
          Every page tells a part
          <br />
          of my story.
        </h2>

        <p>
          Take a moment, open the journal,
          and explore my learning journey.
        </p>
      </section>

      <Cover onOpen={onOpen} />

      <footer className="footer">
        © 2026 Padma Aangmu Lama
      </footer>

    </main>
  );
}

export default Home;
