import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("User");
  const [emergencyContact, setEmergencyContact] = useState("+91 98765 43210");

  // Fake Call States
  const [showCallSetup, setShowCallSetup] = useState(false);
  const [callerName, setCallerName] = useState("Amma ❤️");
  const [countdown, setCountdown] = useState(null);
  const [callState, setCallState] = useState("idle"); // "idle" | "ringing" | "connected"
  const [callSeconds, setCallSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);

  const audioCtxRef = useRef(null);
  const ringIntervalRef = useRef(null);

  useEffect(() => {
    const savedName = localStorage.getItem("user_name");
    const savedContact = localStorage.getItem("emergency_contact");
    if (savedName) setUserName(savedName);
    if (savedContact) setEmergencyContact(savedContact);

    return () => {
      stopRingtone();
    };
  }, []);

  // Countdown timer before fake call triggers
  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      triggerIncomingCall();
      return;
    }
    const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Active call duration timer
  useEffect(() => {
    if (callState !== "connected") return;
    const timer = setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [callState]);

  // Built-in Realistic Phone Ringtone Generator (No external MP3 needed!)
  const playRingBurst = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = "sine";
      osc2.type = "sine";
      osc1.frequency.setValueAtTime(440, ctx.currentTime);
      osc2.frequency.setValueAtTime(480, ctx.currentTime);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 1.1);
      osc2.stop(ctx.currentTime + 1.1);

      if (navigator.vibrate) {
        navigator.vibrate([400, 200, 400]);
      }
    } catch (err) {
      console.log("Audio ring skipped:", err);
    }
  };

  const startRingtone = () => {
    playRingBurst();
    ringIntervalRef.current = setInterval(playRingBurst, 2200);
  };

  const stopRingtone = () => {
    if (ringIntervalRef.current) {
      clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if (navigator.vibrate) {
      navigator.vibrate(0);
    }
  };

  const triggerIncomingCall = () => {
    setShowCallSetup(false);
    setCallSeconds(0);
    setIsMuted(false);
    setIsSpeaker(false);
    setCallState("ringing");
    startRingtone();
  };

  const scheduleFakeCall = (delaySeconds) => {
    setShowCallSetup(false);
    if (delaySeconds === 0) {
      triggerIncomingCall();
    } else {
      setCountdown(delaySeconds);
    }
  };

  const acceptCall = () => {
    stopRingtone();
    setCallState("connected");
  };

  const endCall = () => {
    stopRingtone();
    setCallState("idle");
    setCallSeconds(0);
  };

  const formatDuration = (secs) => {
    const mins = String(Math.floor(secs / 60)).padStart(2, "0");
    const rem = String(secs % 60).padStart(2, "0");
    return `${mins}:${rem}`;
  };

  const handleLogout = () => {
    stopRingtone();
    localStorage.removeItem("user_name");
    localStorage.removeItem("emergency_contact");
    navigate("/login");
  };

  // ==========================================
  // FULL-SCREEN REALISTIC FAKE CALL OVERLAY
  // ==========================================
  if (callState !== "idle") {
    return (
      <div
        style={{
          height: "100vh",
          width: "100vw",
          background: "linear-gradient(180deg, #0F172A 0%, #1E293B 100%)",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "55px 24px 50px 24px",
          boxSizing: "border-box",
          fontFamily: "'Poppins', sans-serif"
        }}
      >
        {/* Caller Info */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "84px",
              height: "84px",
              borderRadius: "50%",
              backgroundColor: "#334155",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "38px",
              margin: "0 auto 16px auto",
              boxShadow: "0 0 0 8px rgba(255,255,255,0.06)"
            }}
          >
            👤
          </div>
          <h2 style={{ margin: "0 0 6px 0", fontSize: "26px", fontWeight: "700" }}>
            {callerName}
          </h2>
          <p style={{ margin: "0 0 6px 0", color: "#94A3B8", fontSize: "13px" }}>
            Mobile • {emergencyContact}
          </p>
          <span
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: callState === "ringing" ? "#38BDF8" : "#4ADE80"
            }}
          >
            {callState === "ringing" ? "Incoming call..." : formatDuration(callSeconds)}
          </span>
        </div>

        {/* Active Call Controls (Shown when call is accepted) */}
        {callState === "connected" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "22px",
              width: "100%",
              maxWidth: "280px",
              textAlign: "center"
            }}
          >
            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              style={{
                backgroundColor: isMuted ? "#FFFFFF" : "rgba(255,255,255,0.12)",
                color: isMuted ? "#0F172A" : "#FFFFFF",
                border: "none",
                borderRadius: "50%",
                width: "62px",
                height: "62px",
                margin: "0 auto",
                fontSize: "20px",
                cursor: "pointer"
              }}
            >
              🎙️
              <div style={{ fontSize: "9px", marginTop: "2px" }}>Mute</div>
            </button>

            <button
              type="button"
              style={{
                backgroundColor: "rgba(255,255,255,0.12)",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "50%",
                width: "62px",
                height: "62px",
                margin: "0 auto",
                fontSize: "20px",
                cursor: "pointer"
              }}
            >
              ⌨️
              <div style={{ fontSize: "9px", marginTop: "2px" }}>Keypad</div>
            </button>

            <button
              type="button"
              onClick={() => setIsSpeaker(!isSpeaker)}
              style={{
                backgroundColor: isSpeaker ? "#FFFFFF" : "rgba(255,255,255,0.12)",
                color: isSpeaker ? "#0F172A" : "#FFFFFF",
                border: "none",
                borderRadius: "50%",
                width: "62px",
                height: "62px",
                margin: "0 auto",
                fontSize: "20px",
                cursor: "pointer"
              }}
            >
              🔊
              <div style={{ fontSize: "9px", marginTop: "2px" }}>Speaker</div>
            </button>
          </div>
        )}

        {/* Accept / Decline / End Call Buttons */}
        {callState === "ringing" ? (
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              width: "100%",
              maxWidth: "280px"
            }}
          >
            <div style={{ textAlign: "center" }}>
              <button
                type="button"
                onClick={endCall}
                style={{
                  width: "66px",
                  height: "66px",
                  borderRadius: "50%",
                  backgroundColor: "#EF4444",
                  color: "white",
                  border: "none",
                  fontSize: "26px",
                  cursor: "pointer",
                  boxShadow: "0 6px 18px rgba(239, 68, 68, 0.4)"
                }}
              >
                📵
              </button>
              <div style={{ fontSize: "12px", marginTop: "8px", color: "#CBD5E1" }}>Decline</div>
            </div>

            <div style={{ textAlign: "center" }}>
              <button
                type="button"
                onClick={acceptCall}
                style={{
                  width: "66px",
                  height: "66px",
                  borderRadius: "50%",
                  backgroundColor: "#22C55E",
                  color: "white",
                  border: "none",
                  fontSize: "26px",
                  cursor: "pointer",
                  boxShadow: "0 6px 18px rgba(34, 197, 94, 0.4)"
                }}
              >
                📞
              </button>
              <div style={{ fontSize: "12px", marginTop: "8px", color: "#CBD5E1" }}>Accept</div>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center" }}>
            <button
              type="button"
              onClick={endCall}
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "50%",
                backgroundColor: "#EF4444",
                color: "white",
                border: "none",
                fontSize: "26px",
                cursor: "pointer",
                boxShadow: "0 6px 18px rgba(239, 68, 68, 0.4)"
              }}
            >
              📵
            </button>
            <div style={{ fontSize: "12px", marginTop: "8px", color: "#CBD5E1" }}>End Call</div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================
  // MAIN DASHBOARD VIEW
  // ==========================================
  return (
    <div
      style={{
        height: "100vh",
        maxHeight: "100vh",
        width: "100vw",
        backgroundColor: "#F8FAFC",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "10px",
        boxSizing: "border-box",
        fontFamily: "'Poppins', sans-serif",
        overflow: "hidden",
        position: "relative"
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          width: "100%",
          maxWidth: "350px",
          borderRadius: "20px",
          padding: "14px 16px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
          border: "1px solid #E2E8F0",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: "7px",
          boxSizing: "border-box"
        }}
      >
        {/* APP HEADER */}
        <div>
          <div style={{ fontSize: "24px", lineHeight: "1" }}>🛡️</div>
          <h2 style={{ margin: "2px 0 0 0", color: "#6366F1", fontSize: "18px", fontWeight: "800" }}>
            SheShield
          </h2>
          <p style={{ margin: "0 0 4px 0", color: "#64748B", fontSize: "10px" }}>
            Your personal safety dashboard
          </p>
          <span
            style={{
              backgroundColor: "#DCFCE7",
              color: "#166534",
              fontSize: "9px",
              fontWeight: "bold",
              padding: "2px 8px",
              borderRadius: "20px",
              display: "inline-block"
            }}
          >
            🟢 Live GPS Active
          </span>
        </div>

        {/* DYNAMIC USER GREETING */}
        <div
          style={{
            backgroundColor: "#F1F5F9",
            padding: "7px 10px",
            borderRadius: "10px",
            textAlign: "left"
          }}
        >
          <h3 style={{ margin: 0, fontSize: "13px", color: "#0F172A" }}>
            Hi, {userName} 👋
          </h3>
          <p style={{ margin: "1px 0 0 0", fontSize: "9px", color: "#64748B" }}>
            Stay alert and stay safe always.
          </p>
        </div>

        {/* NAVIGATION BUTTONS GRID */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {/* 1. Emergency SOS Button */}
          <button
            type="button"
            onClick={() => navigate("/sos")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "7px 10px",
              backgroundColor: "#FEF2F2",
              border: "1px solid #FCA5A5",
              borderRadius: "12px",
              cursor: "pointer",
              textAlign: "left"
            }}
          >
            <span style={{ fontSize: "18px" }}>🚨</span>
            <div>
              <div style={{ fontWeight: "bold", color: "#DC2626", fontSize: "12px" }}>Emergency SOS</div>
              <div style={{ fontSize: "9px", color: "#991B1B" }}>Send instant location alert</div>
            </div>
          </button>

          {/* 2. Fake Call Escape Simulator Button */}
          <button
            type="button"
            onClick={() => setShowCallSetup(true)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "7px 10px",
              backgroundColor: "#F0FDF4",
              border: "1px solid #86EFAC",
              borderRadius: "12px",
              cursor: "pointer",
              textAlign: "left"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "18px" }}>📲</span>
              <div>
                <div style={{ fontWeight: "bold", color: "#15803D", fontSize: "12px" }}>
                  Fake Call Escape
                </div>
                <div style={{ fontSize: "9px", color: "#166534" }}>
                  {countdown !== null
                    ? `Ringing in ${countdown}s...`
                    : "Simulate incoming call to exit safely"}
                </div>
              </div>
            </div>
            {countdown !== null && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  setCountdown(null);
                }}
                style={{
                  fontSize: "10px",
                  backgroundColor: "#DC2626",
                  color: "white",
                  padding: "2px 6px",
                  borderRadius: "6px",
                  fontWeight: "bold"
                }}
              >
                Cancel
              </span>
            )}
          </button>

          {/* 3. View Live Danger Map Button */}
          <button
            type="button"
            onClick={() => navigate("/map")}
            style={{
              padding: "7px",
              backgroundColor: "#EFF6FF",
              border: "1px solid #BFDBFE",
              borderRadius: "12px",
              color: "#2563EB",
              fontWeight: "bold",
              fontSize: "11px",
              cursor: "pointer"
            }}
          >
            🗺️ View Live Danger Map
          </button>

          {/* 4. Emergency Contacts Button */}
          <button
            type="button"
            onClick={() => navigate("/contacts")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "7px 10px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              cursor: "pointer",
              textAlign: "left"
            }}
          >
            <span style={{ fontSize: "18px" }}>📞</span>
            <div>
              <div style={{ fontWeight: "bold", color: "#1E293B", fontSize: "12px" }}>Emergency Contacts</div>
              <div style={{ fontSize: "9px", color: "#64748B" }}>Manage trusted guardians</div>
            </div>
          </button>

          {/* 5. Report Incident Button */}
          <button
            type="button"
            onClick={() => navigate("/incident")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "7px 10px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              cursor: "pointer",
              textAlign: "left"
            }}
          >
            <span style={{ fontSize: "18px" }}>📝</span>
            <div>
              <div style={{ fontWeight: "bold", color: "#1E293B", fontSize: "12px" }}>Report Incident</div>
              <div style={{ fontSize: "9px", color: "#64748B" }}>File an unsafe area report</div>
            </div>
          </button>
        </div>

        {/* LOGOUT BUTTON */}
        <button
          type="button"
          onClick={handleLogout}
          style={{
            marginTop: "2px",
            padding: "6px",
            backgroundColor: "#FFFFFF",
            border: "1px solid #CBD5E1",
            borderRadius: "10px",
            color: "#475569",
            fontWeight: "bold",
            fontSize: "11px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      {/* FAKE CALL SETUP MODAL */}
      {showCallSetup && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "16px",
            zIndex: 1000
          }}
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              width: "100%",
              maxWidth: "310px",
              borderRadius: "20px",
              padding: "18px",
              boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
              textAlign: "center"
            }}
          >
            <h3 style={{ margin: "0 0 4px 0", fontSize: "16px", color: "#0F172A" }}>
              📲 Setup Fake Call
            </h3>
            <p style={{ margin: "0 0 12px 0", fontSize: "11px", color: "#64748B" }}>
              Choose caller & trigger delay
            </p>

            <div style={{ display: "flex", gap: "6px", marginBottom: "14px" }}>
              {["Amma ❤️", "Appa 🛡️", "Police 🚓"].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setCallerName(name)}
                  style={{
                    flex: 1,
                    padding: "8px 4px",
                    borderRadius: "10px",
                    border: callerName === name ? "2px solid #16A34A" : "1px solid #CBD5E1",
                    backgroundColor: callerName === name ? "#F0FDF4" : "#FFFFFF",
                    fontSize: "11px",
                    fontWeight: "bold",
                    cursor: "pointer"
                  }}
                >
                  {name}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <button
                type="button"
                onClick={() => scheduleFakeCall(0)}
                style={{
                  padding: "10px",
                  backgroundColor: "#16A34A",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "bold",
                  fontSize: "12px",
                  cursor: "pointer"
                }}
              >
                📞 Call Right Now
              </button>
              <button
                type="button"
                onClick={() => scheduleFakeCall(5)}
                style={{
                  padding: "10px",
                  backgroundColor: "#EFF6FF",
                  color: "#2563EB",
                  border: "1px solid #BFDBFE",
                  borderRadius: "10px",
                  fontWeight: "bold",
                  fontSize: "12px",
                  cursor: "pointer"
                }}
              >
                ⏱️ Call in 5 Seconds
              </button>
              <button
                type="button"
                onClick={() => setShowCallSetup(false)}
                style={{
                  padding: "8px",
                  backgroundColor: "transparent",
                  color: "#64748B",
                  border: "none",
                  fontSize: "11px",
                  cursor: "pointer"
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
