import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const dangerIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

export default function DangerMap() {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState([]);
  const [userLocation, setUserLocation] = useState([13.0827, 80.2707]);

  const getCurrentUserId = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        return parsed.email || parsed.id || parsed.name || storedUser;
      } catch {
        return storedUser;
      }
    }
    return localStorage.getItem("userEmail") || localStorage.getItem("userName") || "guest_user";
  };

  const currentUserId = getCurrentUserId();

  const fetchIncidents = async () => {
    try {
      const res = await fetch("http://[https://she-shield-f6ym.onrender.com]/incident");
      const data = await res.json();
      setIncidents(data);
    } catch (error) {
      console.error("Error fetching incidents:", error);
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
      });
    }
    fetchIncidents();
  }, []);

  // 🗑️ Creator-Only Delete Function
  const handleDeleteSingleReport = async (incidentId) => {
    if (!window.confirm("Do you want to delete your danger spot report?")) return;

    try {
      const res = await fetch(`http://[https://she-shield-f6ym.onrender.com]/incident/${incidentId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUserId }),
      });

      const data = await res.json();
      if (res.ok) {
        setIncidents(incidents.filter((item) => item._id !== incidentId));
        alert("Your danger spot report was removed! 🧼");
      } else {
        alert(data.message || "You can only delete your own reports!");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Server error while deleting!");
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center', fontFamily: "'Poppins', sans-serif" }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <button
          onClick={() => navigate('/home')}
          style={{
            padding: '8px 14px',
            border: 'none',
            borderRadius: '12px',
            backgroundColor: '#F1F5F9',
            color: '#334155',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '13px'
          }}
        >
          ← Back
        </button>
        <span style={{ color: '#7C3AED', fontWeight: '800', fontSize: '14px' }}>Live Danger Map</span>
      </div>

      <h2 style={{ margin: '6px 0' }}>⚠️ Live Safety & Unsafe Zone Map</h2>
      <p style={{ color: '#666', marginBottom: '15px', fontSize: '13px' }}>
        Click any red marker for details. You can only delete spots reported by you.
      </p>
      
      <div style={{ height: '450px', width: '100%', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
        <MapContainer center={userLocation} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='© OpenStreetMap contributors'
          />
          
          {incidents.map((item) => (
            item.lat && item.lng && (
              <Marker key={item._id} position={[item.lat, item.lng]} icon={dangerIcon}>
                <Popup>
                  <div style={{ textAlign: 'left', padding: '4px', minWidth: '160px' }}>
                    <strong style={{ color: '#DC2626' }}>⚠️ Alert: {item.type || "Unsafe Spot"}</strong>
                    <p style={{ margin: '6px 0', fontSize: '12px' }}>{item.description || "Reported unsafe area."}</p>
                    {item.date && (
                      <small style={{ color: '#64748B', display: 'block', marginBottom: '8px' }}>
                        Date: {new Date(item.date).toLocaleDateString()}
                      </small>
                    )}
                    
                    {/* Show Delete Button ONLY to the Creator */}
                    {item.userId === currentUserId ? (
                      <button
                        onClick={() => handleDeleteSingleReport(item._id)}
                        style={{
                          width: '100%',
                          padding: '6px',
                          backgroundColor: '#EF4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '11px',
                          fontWeight: 'bold'
                        }}
                      >
                        🗑️ Delete My Report
                      </button>
                    ) : (
                      <span style={{ fontSize: '11px', color: '#7C3AED', fontWeight: '600' }}>
                        🛡️ Verified Community Report
                      </span>
                    )}
                  </div>
                </Popup>
              </Marker>
            )
          ))}
        </MapContainer>
      </div>
    </div>
  );
}