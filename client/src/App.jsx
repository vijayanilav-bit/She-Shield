import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Importing Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import SOS from "./pages/SOS";
import Incident from "./pages/Incident";
import Contacts from "./pages/Contacts";
import DangerMap from './pages/DangerMap';
function App() {
  return (
    <Routes>
      {/* Default route redirects to Login */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* App Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/sos" element={<SOS />} />
      <Route path="/report" element={<Incident />} />
      <Route path="/incident" element={<Incident />} />
      <Route path="/contacts" element={<Contacts />} />
      <Route path="/map" element={<DangerMap />} />
      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
