import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCaregiver() {

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [relation, setRelation] = useState("");

  const navigate = useNavigate();

  function handleAddCaregiver() {
    if (!email || !phone || !relation) {
      alert("Please fill all fields");
      return;
    }

    fetch("http://127.0.0.1:5000/add_caregiver", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        patient_id: localStorage.getItem("user_id"),
        email: email,
        phone: phone,
        relation: relation,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        navigate("/caregiver");  // Go to caregiver dashboard after success
      })
      .catch((err) => console.error("Error:", err));
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Add Family Caregiver</h1>

      <input
        type="email"
        placeholder="Caregiver Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: "10px", marginBottom: "15px", width: "300px" }}
      /><br/>

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ padding: "10px", marginBottom: "15px", width: "300px" }}
      /><br/>

      <input
        type="text"
        placeholder="Relation (Mother, Brother)"
        value={relation}
        onChange={(e) => setRelation(e.target.value)}
        style={{ padding: "10px", marginBottom: "15px", width: "300px" }}
      /><br/>

      <button
        onClick={handleAddCaregiver}
        style={{
          backgroundColor: "green",
          color: "white",
          padding: "10px 20px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Add Caregiver
      </button>
    </div>
  );
}
