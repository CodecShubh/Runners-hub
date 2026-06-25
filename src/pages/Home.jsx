import React from "react";
import "./home.css";
import bg from "../assets/loginpagebg.png";

export default function Home() {
  return (
    <div className="home-page" style={{ backgroundImage: `url(${bg})` }}>
      
      <div className="overlay"></div>

      {/* NAVBAR */}
      <header className="nav">
        <h2>🏃‍♂️ Runners Hub</h2>

        <div className="nav-links">
          <span>Dashboard</span>
          <span>My Runs</span>
          <span>Profile</span>
        </div>
      </header>

      {/* HERO */}
      <div className="hero">
        <h1>Run Beyond Limits</h1>
        <p>Track your pace. Build your streak. Own your journey.</p>

        <button>Start New Run</button>
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="card">
          <h3>12</h3>
          <p>Runs</p>
        </div>

        <div className="card">
          <h3>48 KM</h3>
          <p>Distance</p>
        </div>

        <div className="card">
          <h3>5</h3>
          <p>Day Streak</p>
        </div>
      </div>
    </div>
  );
}