import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import reasoningQuestions from "../data/reasoningQuestions";

function ReasoningQuiz() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/quiz", {
      state: {
        title: "Reasoning Quiz",
        questions: reasoningQuestions,
      },
    });
  }, [navigate]);

  return null;
}

export default ReasoningQuiz;