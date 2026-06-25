import React from "react";
import "./login.css";
import bg from "../assets/loginpagebg.png";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // Prevent page refresh
    navigate("/home");  // Go to Home page
  };

  return (
    <div
      className="login-page"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay"></div>

      {/* Floating light orbs */}
      <div className="orb orb1"></div>
      <div className="orb orb2"></div>

      <div className="login-card">
        <h1 className="title">🏃‍♂️ Runners Hub</h1>
        <p className="subtitle">Enter the runner's zone</p>

        <form className="form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">
            Get Started
          </button>
        </form>

        <div className="links">
          <span>Forgot password?</span>
          <span>Create account</span>
        </div>
      </div>
    </div>
  );
}