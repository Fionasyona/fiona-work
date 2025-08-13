import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/WelcomePage.css";

const WelcomePage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/LoginPage");
  };

  return (
    <div className="welcome-container">
      {/* Main card */}
      <div className="welcome-card">
        {/* Decorative background */}
        <div className="welcome-background"></div>

        {/* Content section */}
        <div className="welcome-content">
          <h1 className="welcome-title">Welcome</h1>
          <p className="welcome-subtitle">
            Sign in to your Registered Account.
          </p>
        </div>

        {/* Button section */}
        <div className="welcome-footer">
          <button className="get-started-btn" onClick={handleGetStarted}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
