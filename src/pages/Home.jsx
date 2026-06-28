import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const handleStartQuiz = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      alert("Please Login or Register First!");
      navigate("/login");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="hero">

        <div className="hero-left">

          <h3>WELCOME TO</h3>

          <h1>
            Smart Quiz <span>Platform</span>
          </h1>

          <p>
            Improve your Coding, Aptitude, Reasoning and Technical skills
            through interactive quizzes designed for students, job seekers
            and professionals.

            Challenge yourself, track your progress and become interview
            ready with our real-time quiz platform.
          </p>

          <button onClick={handleStartQuiz}>
            Start Quiz
          </button>

        </div>

        <div className="hero-right">

          <div className="glass-card">

            <h2>1000+</h2>
            <p>Questions</p>

          </div>

          <div className="glass-card">

            <h2>500+</h2>
            <p>Users</p>

          </div>

          <div className="glass-card">

            <h2>50+</h2>
            <p>Categories</p>

          </div>

          <div className="glass-card">

            <h2>95%</h2>
            <p>Success Rate</p>

          </div>

        </div>

      </div>

      <section className="features">

        <h1>Why Choose Smart Quiz Platform?</h1>

        <div className="feature-container">

          <div className="feature-card">
            💻
            <h2>Coding Practice</h2>

            <p>
              Practice C, C++, Java, Python,
              HTML, CSS and JavaScript.
            </p>

          </div>

          <div className="feature-card">
            🧮
            <h2>Aptitude</h2>

            <p>
              Improve quantitative aptitude with
              real interview questions.
            </p>

          </div>

          <div className="feature-card">
            🧠
            <h2>Reasoning</h2>

            <p>
              Solve logical reasoning,
              puzzles and coding-decoding.
            </p>

          </div>

          <div className="feature-card">
            💼
            <h2>Technical</h2>

            <p>
              Learn DBMS, OS, Networks,
              SQL and OOP concepts.
            </p>

          </div>

        </div>

      </section>

    </>
  );
}

export default Home;