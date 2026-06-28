import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import technicalQuestions from "../data/technicalQuestions";

function TechnicalQuiz() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/quiz", {
      state: {
        title: "Technical Quiz",
        questions: technicalQuestions,
      },
    });
  }, [navigate]);

  return null;
}

export default TechnicalQuiz;