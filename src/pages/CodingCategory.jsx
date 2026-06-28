import React from "react";
import { useNavigate } from "react-router-dom";
import "./CodingCategory.css";
// import codingQuestions from "../data/codingQuestions"; // Remove if not used

function CodingCategory() {
  const navigate = useNavigate();

  const languages = [
    "C",
    "C++",
    "Java",
    "Python",
    "JavaScript",
    "HTML & CSS",
  ];

  const selectLanguage = (language) => {
  localStorage.setItem("selectedCategory", "Coding");
  localStorage.setItem("selectedLanguage", language);

    navigate("/coding-quiz", {
      state: {
        language,
      },
    });
  };

  return (
    <div className="coding-page">
      <h1>Coding Quiz</h1>

      <p>Select a Programming Language</p>

      <div className="language-grid">
        {languages.map((language, index) => (
          <button
            key={index}
            className="language-btn"
            onClick={() => selectLanguage(language)}
          >
            {language}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CodingCategory;