import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        
        <div className="welcome-badge">🛡️</div>
        
        <h1 className="welcome-title">She Shield</h1>
        <p className="welcome-subtitle">Your safety, our priority.</p>

        <div className="btn-group">
          <button 
            type="button"
            className="btn-login"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button 
            type="button"
            className="btn-register"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>

      </div>
    </div>
  );
}

export default Welcome;