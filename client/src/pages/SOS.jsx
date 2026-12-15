import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SOS() {
  const navigate = useNavigate();
  const [locationText, setLocationText] = useState("Fetching location...");
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          setCoords({ lat, lng });
          setLocationText(`Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`);
        },
        (err) => {
          setLocationText("Location access denied / Unavailable");
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setLocationText("Geolocation not supported");
    }
  }, []);

  const triggerAlarm = () => {
    alert("🚨 Emergency SOS Triggered! Location captured.");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FFF5F5",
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
          boxShadow: "0 10px 25px rgba(239, 68, 68, 0.12)",
          border: "1px solid #FECDD3",
          textAlign: "center",
          boxSizing: "border-box"
        }}
      >
        {/* HEADER TOP BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px"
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
          <span
            style={{
              color: "#DC2626",
              fontWeight: "800",
              fontSize: "13px"
            }}
          >
            Emergency Mode
          </span>
        </div>

        {/* TITLE */}
        <h2 style={{ margin: "0 0 4px 0", color: "#DC2626", fontSize: "22px", fontWeight: "800" }}>
          Emergency SOS
        </h2>
        <p style={{ margin: "0 0 20px 0", color: "#64748B", fontSize: "12px" }}>
          Pressing below triggers alarm & captures live GPS
        </p>

        {/* SOS BUTTON */}
        <div style={{ position: "relative", display: "inline-block", marginBottom: "20px" }}>
          <button
            onClick={triggerAlarm}
            style={{
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              backgroundColor: "#DC2626",
              border: "6px solid #FCA5A5",
              color: "white",
              fontSize: "22px",
              fontWeight: "900",
              cursor: "pointer",
              boxShadow: "0 0 25px rgba(220, 38, 38, 0.5)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              margin: "0 auto"
            }}
          >
            <span style={{ fontSize: "28px" }}>🚨</span>
            <span>SOS</span>
          </button>
        </div>

        {/* LOCATION DISPLAY */}
        <div
          style={{
            backgroundColor: "#F8FAFC",
            padding: "10px",
            borderRadius: "12px",
            fontSize: "12px",
            color: "#475569",
            marginBottom: "16px",
            border: "1px solid #E2E8F0"
          }}
        >
          📍 {locationText}
        </div>

        {/* EMERGENCY HELPLINE CALL BUTTONS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          
          {/* 1. Women Helpline 1091 */}
          <a
            href="tel:1091"
            style={{
              textDecoration: "none",
              padding: "12px",
              backgroundColor: "#E11D48",
              color: "white",
              borderRadius: "14px",
              fontWeight: "bold",
              fontSize: "13px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(225, 29, 72, 0.25)"
            }}
          >
            📞 Call Women Helpline (1091)
          </a>

          {/* 2. National Emergency Service 112 */}
          <a
            href="tel:112"
            style={{
              textDecoration: "none",
              padding: "12px",
              backgroundColor: "#1E293B",
              color: "white",
              borderRadius: "14px",
              fontWeight: "bold",
              fontSize: "13px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
          >
            🚓 Call Emergency Services (112)
          </a>

        </div>
      </div>
    </div>
  );
}