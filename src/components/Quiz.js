import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const allQuestions = {
  "HTML & CSS": [
    {
      question: "HTML stands for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Home Tool Markup Language",
        "None"
      ],
      answer: "Hyper Text Markup Language"
    },
    {
      question: "CSS is mainly used for?",
      options: [
        "Database",
        "Styling",
        "Networking",
        "Server"
      ],
      answer: "Styling"
    }
  ],

  JavaScript: [
    {
      question: "JavaScript is a?",
      options: [
        "Programming Language",
        "Database",
        "Operating System",
        "Browser"
      ],
      answer: "Programming Language"
    },
    {
      question: "Which keyword declares a variable?",
      options: [
        "let",
        "int",
        "char",
        "float"
      ],
      answer: "let"
    }
  ],

  Python: [
    {
      question: "Python is a ______ language.",
      options: [
        "Programming",
        "Database",
        "Browser",
        "Operating System"
      ],
      answer: "Programming"
    },
    {
      question: "Which keyword is used to define a function?",
      options: [
        "define",
        "function",
        "def",
        "func"
      ],
      answer: "def"
    }
  ]
};

function Quiz() {
  const navigate = useNavigate();

  const language = localStorage.getItem("selectedLanguage");
  const category = localStorage.getItem("selectedCategory") || "Coding";

  const questions = allQuestions[language] || [];

  const [current, setCurrent] = useState(0);
  const [time, setTime] = useState(30);
  const [score, setScore] = useState(0);

  // Login Check
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      alert("Please Login First");
      navigate("/login");
      return;
    }

    if (questions.length === 0) {
      alert("Please select a programming language first.");
      navigate("/coding");
    }
  }, [navigate, questions.length]);

  // Timer
  useEffect(() => {
    if (time <= 0) {
      finishQuiz();
      return;
    }

    const timer = setTimeout(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [time]);

  // Save quiz attempt
  const saveQuizResult = (finalScore) => {
    localStorage.setItem("score", finalScore);

    const history =
      JSON.parse(localStorage.getItem("quizHistory")) || [];

    const attempt = {
      id: history.length + 1,
      category,
      language,
      score: finalScore,
      total: questions.length,
      percentage: Math.round(
        (finalScore / questions.length) * 100
      ),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString()
    };

    history.push(attempt);

    localStorage.setItem(
      "quizHistory",
      JSON.stringify(history)
    );

    const highest = Math.max(
      ...history.map((q) => q.score)
    );

    localStorage.setItem("highestScore", highest);

    localStorage.setItem(
      "totalQuizzes",
      history.length
    );

    navigate("/dashboard");
  };

  // Answer Click
  const handleAnswer = (option) => {
    let updatedScore = score;

    if (option === questions[current].answer) {
      updatedScore = score + 1;
      setScore(updatedScore);
    }

    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setTime(30);
    } else {
      saveQuizResult(updatedScore);
    }
  };

  // Timer Finished
  const finishQuiz = () => {
    saveQuizResult(score);
  };

  if (questions.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h1>{language} Quiz</h1>

      <h2>Time Left: {time} sec</h2>

      <h3>
        Question {current + 1} of {questions.length}
      </h3>

      <h2>{questions[current].question}</h2>

      {questions[current].options.map((option, index) => (
        <div
          key={index}
          style={{ marginTop: "15px" }}
        >
          <button
            onClick={() => handleAnswer(option)}
            style={{
              width: "250px",
              padding: "12px",
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            {option}
          </button>
        </div>
      ))}
    </div>
  );
}

export default Quiz;