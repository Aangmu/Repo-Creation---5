
import React, { useState } from "react";
import Home from "./views/Home";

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
        <div className="placeholder">
          <h1>Your Journal is Open!</h1>
          <p>Notebook pages will be added next.</p>

          <button onClick={() => setIsOpen(false)}>
            Close Journal
          </button>
        </div>
      )}
    </>
  );
}

export default App;
