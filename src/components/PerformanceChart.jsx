import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Line, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function PerformanceChart() {

  const history =
    JSON.parse(localStorage.getItem("quizHistory")) || [];

  const labels = history.map((quiz) => `Quiz ${quiz.id}`);

  const scores = history.map((quiz) => quiz.score);

  const percentages = history.map((quiz) => quiz.percentage);

  // Bar Chart
  const barData = {
    labels,
    datasets: [
      {
        label: "Quiz Scores",
        data: scores,
        backgroundColor: "#2563eb"
      }
    ]
  };

  // Line Chart
  const lineData = {
    labels,
    datasets: [
      {
        label: "Performance %",
        data: percentages,
        borderColor: "#10b981",
        backgroundColor: "#10b981",
        fill: false
      }
    ]
  };

  // Category Count
  const coding = history.filter(q => q.category === "Coding").length;
  const aptitude = history.filter(q => q.category === "Aptitude").length;
  const reasoning = history.filter(q => q.category === "Reasoning").length;
  const technical = history.filter(q => q.category === "Technical").length;

  const pieData = {
    labels: [
      "Coding",
      "Aptitude",
      "Reasoning",
      "Technical"
    ],
    datasets: [
      {
        data: [
          coding,
          aptitude,
          reasoning,
          technical
        ],
        backgroundColor: [
          "#2563eb",
          "#22c55e",
          "#f97316",
          "#e11d48"
        ]
      }
    ]
  };

  return (

    <div>

      <h2>📊 Quiz Score</h2>

      <Bar data={barData} />

      <br /><br />

      <h2>📈 Performance Trend</h2>

      <Line data={lineData} />

      <br /><br />

      <h2>🥧 Category Distribution</h2>

      <div style={{ width: "350px" }}>
        <Pie data={pieData} />
      </div>

    </div>

  );

}

export default PerformanceChart;