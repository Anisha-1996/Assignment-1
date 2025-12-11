import React, { useState } from "react";

import "../styles/Task5.css";

function Task5() {
  const questions = [
    {
      question: "What is React?",
      options: ["Library", "Framework", "Language", "Database"],
      answer: "Library",
    },
    {
      question: "Which hook is used for state?",
      options: ["useEffect", "useState", "useRef", "useMemo"],
      answer: "useState",
    },
    {
      question: "What command creates a Vite React project?",
      options: ["npm run react", "npm create vite@latest", "npm init react", "npm vite init"],
      answer: "npm create vite@latest",
    }
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const nextQuestion = () => {
    if (selected === questions[currentQ].answer) {
      setScore(score + 1);
    }

    setSelected(null);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="task5-container">
      <h1>Quiz App</h1>

      {showResult ? (
        <div className="result-box">
          <h2>Your Score: {score} / {questions.length}</h2>
        </div>
      ) : (
        <div className="quiz-box">
          <h3>{questions[currentQ].question}</h3>

          <div className="options">
            {questions[currentQ].options.map((opt, index) => (
              <button
                key={index}
                className={selected === opt ? "selected" : ""}
                onClick={() => setSelected(opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          <button 
            className="next-btn"
            disabled={!selected}
            onClick={nextQuestion}
          >
            {currentQ === questions.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Task5;
