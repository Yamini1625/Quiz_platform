import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Editor from "@monaco-editor/react";
import axios from "axios";
import codingQuestions from "../data/codingQuestions";
import "./CodingQuiz.css";

function CodingQuiz() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedLanguage =
    location.state?.language ||
    localStorage.getItem("selectedLanguage") ||
    "Python";

  const languageMap = {
    C: "c",
    "C++": "cpp",
    Java: "java",
    Python: "python",
    JavaScript: "javascript",
    "HTML & CSS": "html",
  };

  const [language, setLanguage] = useState(
    languageMap[selectedLanguage] || "python"
  );

  const filteredQuestions = codingQuestions.filter((question) =>
    question.languages.includes(selectedLanguage)
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timer, setTimer] = useState(3600);
  const [answers, setAnswers] = useState({});
  const [output, setOutput] = useState("");

  const handleSubmit = useCallback(() => {
    alert("Coding Assessment Submitted Successfully!");
    navigate("/dashboard");
  }, [navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [handleSubmit]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs}:${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  if (filteredQuestions.length === 0) {
    return (
      <div className="coding-container">
        <h2>No Coding Questions Available</h2>
        <button onClick={() => navigate("/coding")}>Back</button>
      </div>
    );
  }

  const question = filteredQuestions[currentQuestion];

  const handleCodeChange = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: value || "",
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setOutput("");
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
      setOutput("");
    }
  };

  const runCode = async () => {
    const code = answers[currentQuestion] || "";

    if (!code.trim()) {
      setOutput("Please write some code first.");
      return;
    }

    try {
      setOutput("Running...");

      const versionMap = {
        c: "10.2.0",
        cpp: "10.2.0",
        java: "15.0.2",
        python: "3.10.0",
        javascript: "18.15.0",
      };

      const response = await axios.post(
        "http://localhost:5000/api/code/run",
        {
          language,
          version: versionMap[language],
          code,
        }
      );

      const result = response.data;

      if (result.run.stderr) {
        setOutput(result.run.stderr);
      } else {
        setOutput(result.run.stdout || "Program executed successfully.");
      }
    } catch (error) {
      console.error(error);
      setOutput("Error connecting to backend.");
    }
  };

  return (
    <div className="coding-container">
      <div className="coding-header">
        <h2>{selectedLanguage} Coding Assessment</h2>
        <h3>⏳ {formatTime(timer)}</h3>
      </div>

      <div className="coding-body">
        <div className="question-panel">
          <h3>
            Question {currentQuestion + 1} / {filteredQuestions.length}
          </h3>

          <h2>{question.title}</h2>

          <p>
            Difficulty: <b>{question.difficulty}</b>
          </p>

          <pre>{question.description}</pre>
        </div>

        <div className="editor-panel">
          <label>Select Language</label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="c">C</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="html">HTML & CSS</option>
          </select>

          <Editor
            height="450px"
            language={language}
            theme="vs-dark"
            value={answers[currentQuestion] || ""}
            onChange={handleCodeChange}
          />

          <div className="buttons">
            <button onClick={runCode}>▶ Run Code</button>

            <button
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              ⬅ Previous
            </button>

            {currentQuestion === filteredQuestions.length - 1 ? (
              <button onClick={handleSubmit}>✅ Submit</button>
            ) : (
              <button onClick={nextQuestion}>Next ➡</button>
            )}

            <button onClick={() => navigate("/dashboard")}>
              🏠 Back
            </button>
          </div>

          <div className="output-panel">
            <h3>Output</h3>
            <pre>{output}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CodingQuiz;