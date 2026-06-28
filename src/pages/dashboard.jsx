import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import PerformanceChart from "../components/PerformanceChart";
import UserProfile from "../components/UserProfile";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      alert("Please Login First!");
      navigate("/login");
    }
  }, [navigate]);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const score = Number(localStorage.getItem("score")) || 0;
  const highestScore =
    Number(localStorage.getItem("highestScore")) || score;
  const totalQuizzes =
    Number(localStorage.getItem("totalQuizzes")) || 0;

  const quizHistory =
    JSON.parse(localStorage.getItem("quizHistory")) || [];

  // Average Percentage
  const totalPercentage = quizHistory.reduce(
    (sum, quiz) => sum + quiz.percentage,
    0
  );

  const averagePercentage =
    quizHistory.length > 0
      ? Math.round(totalPercentage / quizHistory.length)
      : 0;

  // Total Questions Attempted
  const totalQuestions = quizHistory.reduce(
    (sum, quiz) => sum + quiz.total,
    0
  );

  // Best & Weakest Category
  const categoryStats = {};

  quizHistory.forEach((quiz) => {
    if (!categoryStats[quiz.category]) {
      categoryStats[quiz.category] = {
        score: 0,
        count: 0,
      };
    }

    categoryStats[quiz.category].score += quiz.percentage;
    categoryStats[quiz.category].count++;
  });

  let bestCategory = "N/A";
  let weakestCategory = "N/A";
  let highest = -1;
  let lowest = 101;

  Object.keys(categoryStats).forEach((category) => {
    const avg =
      categoryStats[category].score /
      categoryStats[category].count;

    if (avg > highest) {
      highest = avg;
      bestCategory = category;
    }

    if (avg < lowest) {
      lowest = avg;
      weakestCategory = category;
    }
  });

  // Recent Quiz
  const recentQuiz =
    quizHistory.length > 0
      ? quizHistory[quizHistory.length - 1]
      : null;

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("selectedCategory");
    localStorage.removeItem("selectedLanguage");

    alert("Logged Out Successfully");
    navigate("/");
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>QuizMaster</h2>

        <ul>
          <li>🏠 Dashboard</li>

          <li onClick={() => navigate("/coding")}>
            💻 Coding
          </li>

          <li onClick={() => navigate("/aptitude")}>
  🧮 Aptitude
</li>

<li onClick={() => navigate("/reasoning")}>
  🧠 Reasoning
</li>

<li onClick={() => navigate("/technical")}>
  💼 Technical
</li>

          <li onClick={logout}>
            🚪 Logout
          </li>
        </ul>
      </div>

      {/* Main */}
      <div className="main">

        {/* Top Bar */}
        <div className="topbar">
          <div>
            <h1>Welcome, {user.fullName || "User"} 👋</h1>
            <p>{user.email}</p>
          </div>
        </div>

        {/* User Profile */}
        <UserProfile />

        {/* Dashboard Cards */}
        <div className="cards">

          <div className="card">
            <h2>{score}</h2>
            <p>Latest Score</p>
          </div>

          <div className="card">
            <h2>{highestScore}</h2>
            <p>Highest Score</p>
          </div>

          <div className="card">
            <h2>{totalQuizzes}</h2>
            <p>Total Quizzes</p>
          </div>

          <div className="card">
            <h2>{averagePercentage}%</h2>
            <p>Average Percentage</p>
          </div>

        </div>

        {/* Analytics */}
        <div className="cards" style={{ marginTop: "20px" }}>

          <div className="card">
            <h2>{totalQuestions}</h2>
            <p>Total Questions</p>
          </div>

          <div className="card">
            <h2>{bestCategory}</h2>
            <p>Best Category</p>
          </div>

          <div className="card">
            <h2>{weakestCategory}</h2>
            <p>Weakest Category</p>
          </div>

          <div className="card">
            <h2>{recentQuiz ? recentQuiz.category : "N/A"}</h2>
            <p>Recent Quiz</p>
          </div>

        </div>
        
        {/* Quiz History */}
        <div className="history">

          <h2>Quiz History</h2>

          {quizHistory.length === 0 ? (
            <p>No Quiz Attempts Yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Quiz</th>
                  <th>Category</th>
                  <th>Language</th>
                  <th>Score</th>
                  <th>%</th>
                  <th>Date</th>
                  <th>Time</th>
                </tr>
              </thead>

              <tbody>
                {quizHistory.map((quiz) => (
                  <tr key={quiz.id}>
                    <td>{quiz.id}</td>
                    <td>{quiz.category}</td>
                    <td>{quiz.language}</td>
                    <td>
                      {quiz.score}/{quiz.total}
                    </td>
                    <td>{quiz.percentage}%</td>
                    <td>{quiz.date}</td>
                    <td>{quiz.time}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          )}

        </div>

        {/* Performance Chart */}
        <div
          style={{
            marginTop: "40px",
            background: "#fff",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <PerformanceChart />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;