import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Result.css";

function Result() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    score = 0,
    total = 0,
    answers = [],
    questions = []
  } = location.state || {};

  const percentage = total
    ? ((score / total) * 100).toFixed(2)
    : 0;

  return (
    <div className="result-container">

      <h1>Quiz Completed 🎉</h1>

      <div className="score-card">

        <h2>
          Score : {score} / {total}
        </h2>

        <h3>
          Percentage : {percentage}%
        </h3>

      </div>

      <button
        className="review-btn"
        onClick={() =>
          navigate("/review", {
            state: { answers, questions }
          })
        }
      >
        Review Answers
      </button>

      <button
        className="home-btn"
        onClick={() => navigate("/dashboard")}
      >
        Go Dashboard
      </button>

    </div>
  );
}

export default Result;