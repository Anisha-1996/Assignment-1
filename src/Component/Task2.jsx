import React, { useState } from "react";

import "../styles/Task2.css"

function Task2() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="task2-container">
      <h1>Password Visibility Toggle</h1>

      <div className="input-group">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
        />

        <button onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default Task2;