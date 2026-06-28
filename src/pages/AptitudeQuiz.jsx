import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import aptitudeQuestions from "../data/aptitudeQuestions";

function AptitudeQuiz() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/quiz", {
      state: {
        title: "Aptitude Quiz",
        questions: aptitudeQuestions,
      },
    });
  }, [navigate]);

  return null;
}

export default AptitudeQuiz;