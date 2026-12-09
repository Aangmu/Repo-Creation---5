
import React, { useState } from "react";
import Home from "./views/Home";
import Notebook from "./components/Notebook";

const pages = [
  {
    label: "01 — Introduction",
    title: "About Me",
    content: "A little introduction about myself goes here.",
  },
  {
    label: "02 — Background",
    title: "Education",
    content: "My academic journey goes here.",
  },
  {
    label: "03 — Professional Journey",
    title: "Experience",
    content: "My professional experience goes here.",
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
