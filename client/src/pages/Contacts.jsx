import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Contacts() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("emergency_contacts_list") || "[]");
    setContacts(saved);
  }, []);

  const handleAddContact = (e) => {
    e.preventDefault();
    if (!name || !phone) return;

    const newContact = { id: Date.now(), name, phone };
    const updated = [...contacts, newContact];
    setContacts(updated);
    localStorage.setItem("emergency_contacts_list", JSON.stringify(updated));

    if (updated.length === 1) {
      localStorage.setItem("emergency_contact", phone);
    }

    setName("");
    setPhone("");
    alert("Emergency contact added!");
  };

  const handleDelete = (id) => {
    const updated = contacts.filter((c) => c.id !== id);
    setContacts(updated);
    localStorage.setItem("emergency_contacts_list", JSON.stringify(updated));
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
          padding: "24px 20px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
          boxSizing: "border-box",
          border: "1px solid #E2E8F0",
          display: "flex",
          flexDirection: "column",
          gap: "14px"
        }}
      >
        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button
            onClick={() => navigate("/home")}
            style={{
              backgroundColor: "#F1F5F9",
              border: "none",
              borderRadius: "10px",
              padding: "6px 12px",
              fontSize: "12px",
              fontWeight: "bold",
              cursor: "pointer",
              color: "#475569"
            }}
          >
            ← Back
          </button>
          <span style={{ fontSize: "12px", color: "#7C3AED", fontWeight: "bold" }}>
            Guardians List
          </span>
        </div>

        {/* ADD CONTACT FORM */}
        <form onSubmit={handleAddContact} style={{ display: "flex", flexDirection: "column", gap: "10px", backgroundColor: "#F8FAFC", padding: "12px", borderRadius: "16px", border: "1px solid #E2E8F0" }}>
          <p style={{ margin: 0, fontSize: "12px", fontWeight: "bold", color: "#0F172A", textAlign: "left" }}>+ Add Emergency Guardian</p>
          <input
            type="text"
            placeholder="Name (e.g. Father, Sister)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ height: "38px", padding: "0 10px", border: "1px solid #CBD5E1", borderRadius: "10px", fontSize: "12px", outline: "none" }}
          />
          <input
            type="tel"
            placeholder="Phone Number (e.g. +91 9876543210)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            style={{ height: "38px", padding: "0 10px", border: "1px solid #CBD5E1", borderRadius: "10px", fontSize: "12px", outline: "none" }}
          />
          <button
            type="submit"
            style={{ height: "38px", backgroundColor: "#7C3AED", color: "#FFF", border: "none", borderRadius: "10px", fontSize: "12px", fontWeight: "bold", cursor: "pointer" }}
          >
            + Save Contact
          </button>
        </form>

        {/* CONTACTS LIST */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <p style={{ margin: 0, fontSize: "12px", fontWeight: "bold", color: "#0F172A", textAlign: "left" }}>
            Saved Guardians ({contacts.length})
          </p>
          
          {contacts.length === 0 ? (
            <div style={{ border: "1px dashed #CBD5E1", borderRadius: "12px", padding: "16px", color: "#94A3B8", fontSize: "12px" }}>
              No contacts added yet.
            </div>
          ) : (
            contacts.map((c) => (
              <div
                key={c.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 12px",
                  border: "1px solid #E2E8F0",
                  borderRadius: "14px"
                }}
              >
                <div style={{ textAlign: "left" }}>
                  <p style={{ margin: 0, fontSize: "13px", fontWeight: "bold", color: "#0F172A" }}>{c.name}</p>
                  <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#64748B" }}>{c.phone}</p>
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  <a
                    href={`tel:${c.phone}`}
                    style={{ textDecoration: "none", backgroundColor: "#DCFCE7", color: "#166534", padding: "6px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: "bold" }}
                  >
                    📞 Call
                  </a>
                  <button
                    onClick={() => handleDelete(c.id)}
                    style={{ backgroundColor: "#FEE2E2", color: "#991B1B", border: "none", padding: "6px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: "bold", cursor: "pointer" }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Contacts;