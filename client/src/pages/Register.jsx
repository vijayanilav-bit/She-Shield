import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name || !identifier || !password) {
      alert("Please fill in all fields.");
      return;
    }

    const userData = { name, identifier, password };
    localStorage.setItem("user", JSON.stringify(userData));
    alert("Registration Successful! Please Login.");
    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#F8FAFC",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px 16px",
        boxSizing: "border-box",
        fontFamily: "'Poppins', sans-serif"
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          width: "100%",
          maxWidth: "380px",
          borderRadius: "28px",
          padding: "28px 22px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
          boxSizing: "border-box",
          border: "1px solid #E2E8F0",
          textAlign: "center"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "20px" }}>
          <span style={{ fontSize: "28px" }}>🛡️</span>
          <h2 style={{ margin: 0, color: "#0F172A", fontSize: "20px", fontWeight: "bold" }}>
            SheShield Register
          </h2>
        </div>

        <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "14px", textAlign: "left" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: "bold", color: "#0F172A", display: "block", marginBottom: "4px" }}>
              Name
            </label>
            <input
              type="text"
              placeholder="e.g. Nila"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                height: "42px",
                padding: "0 12px",
                border: "1px solid #CBD5E1",
                borderRadius: "12px",
                fontSize: "13px",
                outline: "none",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: "12px", fontWeight: "bold", color: "#0F172A", display: "block", marginBottom: "4px" }}>
              Email or Phone Number
            </label>
            <input
              type="text"
              placeholder="Enter email or mobile number"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              style={{
                width: "100%",
                height: "42px",
                padding: "0 12px",
                border: "1px solid #CBD5E1",
                borderRadius: "12px",
                fontSize: "13px",
                outline: "none",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: "12px", fontWeight: "bold", color: "#0F172A", display: "block", marginBottom: "4px" }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  height: "42px",
                  padding: "0 40px 0 12px",
                  border: "1px solid #CBD5E1",
                  borderRadius: "12px",
                  fontSize: "13px",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "4px"
                }}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              height: "44px",
              backgroundColor: "#7C3AED",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "14px",
              fontSize: "14px",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "8px"
            }}
          >
            Register
          </button>
        </form>

        <p style={{ fontSize: "12px", color: "#64748B", margin: "18px 0 0 0" }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{ color: "#7C3AED", fontWeight: "bold", cursor: "pointer" }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;