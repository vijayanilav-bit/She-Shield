import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Incident() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("Harassment");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState({ lat: 13.0827, lng: 80.2707 });
  const [loading, setLoading] = useState(false);

  // Synced with Login.jsx ("user_name" + "emergency_contact")
  const getCurrentUserId = () => {
    const name = (localStorage.getItem("user_name") || "guest").trim().toLowerCase();
    const contact = (localStorage.getItem("emergency_contact") || "0000").trim();
    return `${name}_${contact}`;
  };

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => console.log("GPS fetch skipped or denied"),
        { timeout: 5000 }
      );
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://[https://she-shield-f6ym.onrender.com]/incident", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: getCurrentUserId(),
          type: category,
          lat: location.lat,
          lng: location.lng,
          description,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Report submitted to database successfully! ⚠️");
        navigate("/map");
      } else {
        alert(data.message || "Failed to submit report");
      }
    } catch (error) {
      console.error("Error submitting report:", error);
      alert("Server connection error!");
    } finally {
      setLoading(false);
    }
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
        fontFamily: "'Poppins', sans-serif",
        boxSizing: "border-box"
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          width: "100%",
          maxWidth: "360px",
          borderRadius: "28px",
          padding: "24px 20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
          border: "1px solid #E2E8F0",
          boxSizing: "border-box"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px"
          }}
        >
          <button
            onClick={() => navigate("/home")}
            style={{
              padding: "8px 14px",
              border: "none",
              borderRadius: "12px",
              backgroundColor: "#F1F5F9",
              color: "#334155",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "13px"
            }}
          >
            ← Back
          </button>
          <span style={{ color: "#7C3AED", fontWeight: "800", fontSize: "14px" }}>
            Incident Report
          </span>
        </div>

        <div style={{ marginBottom: "16px" }}>
          <h3 style={{ margin: "0 0 4px 0", color: "#0F172A", fontSize: "18px", fontWeight: "700" }}>
            📝 Report Unsafe Area
          </h3>
          <p style={{ margin: 0, color: "#64748B", fontSize: "12px" }}>
            Help others by marking dangerous zones.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "bold", color: "#334155", display: "block", marginBottom: "6px" }}>
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "1px solid #CBD5E1",
                fontSize: "13px",
                color: "#1E293B",
                outline: "none",
                backgroundColor: "#FFFFFF",
                boxSizing: "border-box"
              }}
            >
              <option value="Harassment">Harassment Zone</option>
              <option value="Poor Lighting">Poor Street Lighting</option>
              <option value="Suspicious Activity">Suspicious Activity</option>
              <option value="Unsafe Area">Isolated / Unsafe Spot</option>
            </select>
          </div>

          <div style={{ textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "bold", color: "#334155", display: "block", marginBottom: "6px" }}>
              Details / Description
            </label>
            <textarea
              rows="3"
              placeholder="Describe the issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "1px solid #CBD5E1",
                boxSizing: "border-box",
                fontSize: "13px",
                color: "#1E293B",
                outline: "none",
                resize: "vertical"
              }}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: "6px",
              padding: "14px",
              backgroundColor: "#7C3AED",
              color: "white",
              border: "none",
              borderRadius: "14px",
              fontWeight: "bold",
              fontSize: "14px",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(124, 58, 237, 0.25)"
            }}
          >
            {loading ? "Submitting..." : "Submit Report ➔"}
          </button>
        </form>
      </div>
    </div>
  );
}