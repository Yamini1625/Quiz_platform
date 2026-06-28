import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Quiz.css";

function Quiz() {
  const navigate = useNavigate();
  const location = useLocation();

  const { questions = [], title = "Quiz" } = location.state || {};

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(
    Array(questions.length).fill(null)
  );
  const [timeLeft, setTimeLeft] = useState(30);

  // Timer
  useEffect(() => {
    if (questions.length === 0) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  if (questions.length === 0) {
    return (
      <div className="quiz-container">
        <h2>No Questions Found</h2>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const handleOptionClick = (option) => {
    const answers = [...selectedAnswers];
    answers[currentQuestion] = option;
    setSelectedAnswers(answers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(30);
    } else {
      calculateResult();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setTimeLeft(30);
    }
  };

  const calculateResult = () => {
    let finalScore = 0;

    selectedAnswers.forEach((answer, index) => {
      if (answer === questions[index].answer) {
        finalScore++;
      }
    });

    navigate("/result", {
      state: {
        score: finalScore,
        total: questions.length,
        title,
      },
    });
  };

  return (
    <div className="quiz-container">

      <h1>{title}</h1>

      <h2>⏳ Time Left: {timeLeft} sec</h2>

      <h3>
        Question {currentQuestion + 1} of {questions.length}
      </h3>

      <h2>{questions[currentQuestion].question}</h2>

      <div className="options">
        {questions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            className={
              selectedAnswers[currentQuestion] === option
                ? "option-btn selected"
                : "option-btn"
            }
            onClick={() => handleOptionClick(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="navigation-buttons">

        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          ⬅ Previous
        </button>

        {currentQuestion === questions.length - 1 ? (
          <button onClick={calculateResult}>
            ✅ Submit Quiz
          </button>
        ) : (
          <button onClick={handleNext}>
            Next ➡
          </button>
        )}

        <button onClick={() => navigate("/dashboard")}>
          🏠 Back
        </button>

      </div>

      <h3>
        Current Score: {score}
      </h3>

    </div>
  );
}

export default Quiz;