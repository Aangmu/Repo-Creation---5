
import React from "react";

function SpiralBinding() {
  return (
    <div className="spiral-binding">
      {Array.from({ length: 18 }).map((_, index) => (
        <div className="spiral-ring" key={index}></div>
      ))}
    </div>
  );
}

export default SpiralBinding;
