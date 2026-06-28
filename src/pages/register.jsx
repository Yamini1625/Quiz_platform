import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    const user = {
      fullName,
      mobile,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(user));

    // User is not logged in immediately after registration
    localStorage.removeItem("isLoggedIn");

    alert("Registration Successful! Please Login.");

    navigate("/login");
  };

  return (
    <>
      {/* Navigation Bar */}
      <Navbar />

      {/* Register Section */}
      <div className="register-page">

        <div className="register-card">

          <h1>Create Account ✨</h1>

          <p>
            Register to access Coding, Aptitude, Reasoning and Technical quizzes.
          </p>

          <form onSubmit={handleRegister}>

            <input
              type="text"
              placeholder="👤 Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <input
              type="tel"
              placeholder="📱 Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="📧 Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="🔒 Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              <label>Show Password</label>
            </div>

            <button type="submit">
              Register
            </button>

          </form>

          <p className="login-text">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </div>

      </div>
    </>
  );
}

export default Register;