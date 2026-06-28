import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import codingQuestions from "../data/codingQuestions";
import "./Coding.css";
import axios from "axios";

function Coding() {

  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [code, setCode] = useState(
    codingQuestions[0].starterCode
  );

  const [timer, setTimer] = useState(1800); // 30 minutes


  // Timer
  useEffect(() => {

    const interval = setInterval(() => {

      setTimer((prev) => {

        if (prev <= 1) {

          clearInterval(interval);

          alert("Time's Up!");

          finishQuiz();

          return 0;
        }

        return prev - 1;

      });

    }, 1000);


    return () => clearInterval(interval);

  }, []);



  const minutes = Math.floor(timer / 60);

  const seconds = timer % 60;



  // Next Question
  const nextQuestion = () => {

    if (currentQuestion < codingQuestions.length - 1) {

      const next = currentQuestion + 1;

      setCurrentQuestion(next);

      setCode(
        codingQuestions[next].starterCode
      );
    }

  };



  // Previous Question
  const previousQuestion = () => {

    if (currentQuestion > 0) {

      const prev = currentQuestion - 1;

      setCurrentQuestion(prev);

      setCode(
        codingQuestions[prev].starterCode
      );
    }

  };



  // Run Code API
  const runCode = async () => {

    console.log("Run clicked");


    try {

      const response = await axios.post(
        "http://localhost:5000/api/code/run",
        {
          language: "javascript",
          version: "18.15.0",
          code: code
        }
      );


      console.log(
        "API Response:",
        response.data
      );


      alert(
        response.data?.run?.output ||
        response.data?.message ||
        "Code executed successfully"
      );


    } catch (error) {


      console.log(
        "ERROR:",
        error.response?.data || error.message
      );


      alert(
        "Code execution failed"
      );

    }

  };



  // Finish
  const finishQuiz = () => {

    alert(
      "Coding Round Completed!"
    );

    navigate("/dashboard");

  };



  return (

    <div className="coding-container">


      <div className="coding-header">


        <h1>
          Coding Assessment
        </h1>


        <div className="timer">

          ⏳ {minutes}:
          {seconds < 10 ? "0" : ""}
          {seconds}

        </div>


      </div>



      <div className="question-card">


        <h2>
          Question {currentQuestion + 1}
        </h2>



        <h3>
          {codingQuestions[currentQuestion].title}
        </h3>



        <p>

          Difficulty :

          <strong>
            {" "}
            {codingQuestions[currentQuestion].difficulty}
          </strong>

        </p>



        <p>
          {codingQuestions[currentQuestion].question}
        </p>



      </div>




      <textarea

        className="editor"

        value={code}

        onChange={(e) =>
          setCode(e.target.value)
        }

      />




      <div className="buttons">


        <button onClick={runCode}>
          ▶ Run Code
        </button>



        <button onClick={previousQuestion}>
          ⬅ Previous
        </button>



        <button onClick={nextQuestion}>
          Next ➡
        </button>



        <button onClick={finishQuiz}>
          Submit
        </button>



      </div>



    </div>

  );

}


export default Coding;