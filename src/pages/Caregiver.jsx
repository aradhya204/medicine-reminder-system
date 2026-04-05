import { useState } from "react";

export default function AddCaregiver({ onCaregiverAdded }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [relation, setRelation] = useState("");
  const [error, setError] = useState("");

  const handleAddCaregiver = async () => {
    setError("");

    const patient_id = localStorage.getItem("user_id");
    if (!patient_id) {
      setError("❌ Login expired!");
      return;
    }

    if (!email || !phone || !relation) {
      setError("⚠ All fields are required!");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:5000/add_caregiver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_id,
          email,
          phone,
          relation
        })
      });

      const data = await res.json();

      if (data.success) {
        alert("🎯 Caregiver linked successfully!");

        // ✅ THIS IS ENOUGH
        if (onCaregiverAdded) {
          onCaregiverAdded(); // go back / refresh list using state
        }

      } else {
        setError(data.message || "Failed to add caregiver");
      }

    } catch (err) {
      setError("❌ Server error, try again!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Family Caregiver</h2>

      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

      <input
        type="email"
        placeholder="Caregiver Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br/><br/>

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      /><br/><br/>

      <input
        type="text"
        placeholder="Relation (Mother, Brother)"
        value={relation}
        onChange={(e) => setRelation(e.target.value)}
      /><br/><br/>

      <button onClick={handleAddCaregiver}>
        ➕ Add Caregiver
      </button>
    </div>
  );
}
