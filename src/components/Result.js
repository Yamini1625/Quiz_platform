import React from "react";

function Result({ score, answers }) {
  return (
    <div className="result-container">
      <h2>Quiz Completed</h2>

      <h3>Your Score: {score}</h3>

      <h2>Review Answers</h2>

      {answers.map((item, index) => (
        <div key={index} className="review-card">
          <p>
            <strong>Question:</strong> {item.question}
          </p>

          <p>
            <strong>Your Answer:</strong> {item.selected}
          </p>

          <p>
            <strong>Correct Answer:</strong> {item.correct}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Result;