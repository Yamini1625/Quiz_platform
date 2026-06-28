import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import CodingCategory from "./pages/CodingCategory";
import Result from "./pages/Result";
import Review from "./pages/Review";
import CodingQuiz from "./pages/CodingQuiz";
import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import Quiz from "./pages/Quiz";
import AptitudeQuiz from "./pages/AptitudeQuiz";
import ReasoningQuiz from "./pages/ReasoningQuiz";
import TechnicalQuiz from "./pages/TechnicalQuiz";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/quiz"
  element={
    <ProtectedRoute>
      <Quiz />
    </ProtectedRoute>
  }
/>
        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
        <Route
  path="/coding"
  element={
    <ProtectedRoute>
      <CodingCategory />
    </ProtectedRoute>
  }
/>

<Route
  path="/quiz"
  element={
    <ProtectedRoute>
      <Quiz />
    </ProtectedRoute>
  }
/>
<Route path="/result" element={<Result />} />
<Route path="/coding-quiz" element={<CodingQuiz />} />
<Route path="/aptitude" element={<AptitudeQuiz />} />
<Route path="/reasoning" element={<ReasoningQuiz />} />
<Route path="/technical" element={<TechnicalQuiz />} />

<Route path="/review" element={<Review />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;