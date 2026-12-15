import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!userName.trim() || !emergencyContact.trim()) {
      alert("Please enter both Name and Emergency Contact Number!");
      return;
    }

    // Save user info & emergency contact locally
    localStorage.setItem("user_name", userName);
    localStorage.setItem("emergency_contact", emergencyContact);

    // Navigate to Home Dashboard
    navigate("/home");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "'Poppins', sans-serif"
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          width: "100%",
          maxWidth: "360px",
          padding: "28px 24px",
          borderRadius: "24px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          border: "1px solid #E2E8F0",
          textAlign: "center"
        }}
      >
        <div style={{ fontSize: "40px", marginBottom: "10px" }}>🛡️</div>
        <h2 style={{ margin: "0 0 6px 0", color: "#1E293B", fontSize: "22px" }}>
          Welcome to SheShield
        </h2>
        <p style={{ margin: "0 0 24px 0", color: "#64748B", fontSize: "13px" }}>
          Setup your safety profile to continue
        </p>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "bold", color: "#475569", display: "block", marginBottom: "6px" }}>
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #CBD5E1",
                fontSize: "14px",
                boxSizing: "border-box",
                outline: "none"
              }}
              required
            />
          </div>

          <div style={{ textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "bold", color: "#475569", display: "block", marginBottom: "6px" }}>
              Primary Emergency Contact Number
            </label>
            <input
              type="tel"
              placeholder="+91 9876543210"
              value={emergencyContact}
              onChange={(e) => setEmergencyContact(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #CBD5E1",
                fontSize: "14px",
                boxSizing: "border-box",
                outline: "none"
              }}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: "8px",
              padding: "12px",
              backgroundColor: "#2563EB",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)"
            }}
          >
            Continue to App ➔
          </button>
        </form>
      </div>
    </div>
  );
}