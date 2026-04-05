import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { Link, useNavigate } from "react-router-dom";

import { useLocation } from "react-router-dom";


  
export default function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const navigate = useNavigate();
  
  
  
  const location = useLocation();
  
const user = JSON.parse(localStorage.getItem("user"));

const params = new URLSearchParams(location.search);
const patientFromQuery = params.get("patient");
const caregiverMode = params.get("caregiver") === "1";

const patientId = caregiverMode
  ? Number(patientFromQuery)
  : user?.id;

const openedByCaregiver = caregiverMode;

// read patient from query (iframe case)
const query = new URLSearchParams(location.search);


// FINAL patient id




  useEffect(() => {
    if (!patientId) return;
    api.get(`/patient/medicines/${patientId}`)
      .then(res => setMedicines(res.data))
      .catch(err => console.error(err));
  }, [patientId]);

  useEffect(() => {
  if (!patientId) return;

  const interval = setInterval(() => {
    api.get(`/patient/medicines/${patientId}`)
      .then(res => setMedicines(res.data))
      .catch(() => {});
  }, 5000); // every 5 sec

  return () => clearInterval(interval);
}, [patientId]);


  const updateStatus = async (id, status) => {
  try {
    const res = await api.put(`/medicine_status/${id}`, { status });

    if (res.status === 200) {
      setMedicines(prev =>
        prev.map(m =>
          m.id === id ? { ...m, status } : m
        )
      );
    }
  } catch (err) {
    console.error("Status update failed", err);
    alert("Failed to update status");
  }
};

const handleDelete = async (id) => {
  if (!window.confirm("Delete this medicine?")) return;

  try {
    await api.delete(`/delete_medicine/${id}`);
    setMedicines(prev => prev.filter(m => m.id !== id));
  } catch (err) {
    console.error("Delete failed", err);
    alert("Delete failed");
  }
};



  return (
    <>
    <style>
      {`
      .action-row {
  display: flex;
  gap: 10px;
  margin-top: 12px;
  flex-wrap: wrap;
}

/* COMMON BUTTON */
.btn {
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  color: #fff;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  transition: all 0.2s ease;
}

.btn:hover {
  transform: translateY(-1px);
  opacity: 0.95;
}

/* STATUS */
.btn-pending { background-color: #f59e0b; } /* amber */
.btn-taken   { background-color: #16a34a; } /* green */
.btn-missed  { background-color: #dc2626; } /* red */

/* EDIT / DELETE */
.btn-edit {
  background-color: #2563eb; /* blue */
  text-decoration: none;
}

.btn-delete {
  background-color: #7c2d12; /* dark red */
}

      `}
    </style>
    
    <div style={{
  maxWidth: "1200px",
  margin: "40px auto",
  padding: "0 20px"
}}>
  {user?.role === "patient" && (
  <div style={{
    background: "#f3f4f6",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "15px"
  }}>
    <strong>Patient ID:</strong> {user.id}
  </div>
)}
      <h1>My Medicines</h1>

      {/* ADD MEDICINE – ONLY FOR PATIENT */}
        
  {(user?.role === "patient" || openedByCaregiver) && (
  <button
    onClick={() =>
      navigate(
        openedByCaregiver
          ? `/add-medicine?patient=${patientId}&caregiver=1`
          : "/add-medicine"
      )
    }
    style={{
      marginBottom: "15px",
      padding: "8px 14px",
      background: "#4f46e5",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer"
    }}
  >
    ➕ Add Medicine
  </button>
)}

<button
  onClick={() => navigate(
    patientId ? `/history?patient=${patientId}` : "/history"
)
  }
  style={{
    background: "#0f766e",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    marginBottom: "20px",
    marginLeft: "10px",
    cursor: "pointer"
  }}
>
  📜 History
</button>

  <div style={{ 
  display: "grid", 
  gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))", 
  gap: "20px" 
}}>
  {medicines.map((m) => (
    
    <div
  key={m.id}
  style={{
    background: "#ffffff",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    borderLeft: m.overall_status === "completed"
      ? "6px solid #16a34a"
      : m.overall_status === "missed"
      ? "6px solid #dc2626"
      : "6px solid #f59e0b",
    transition: "0.2s ease",
    background:
      m.overall_status === "completed"
        ? "#dcfce7"   // green
        : m.overall_status === "missed"
        ? "#fee2e2"   // red
        : m.overall_status === "pending"
        ? "#fef3c7"   // yellow
        : "#ffffff"
  }}
>
    
 

      <h3>{m.name}</h3>
      <p>Dose: {m.dose}</p>
      <p>Time: {m.time}</p>
      <p>Status: {m.overall_status}</p>
      
      <p><b>Total:</b> {m.total_count}</p>
      <p><b>Taken:</b> {m.taken_count} / {m.total_count}</p>
      <p><b>Remaining:</b> {m.remaining_count}</p>
      
      <div style={{ marginBottom: "10px" }}>
        
  <span style={{
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    background:
      m.overall_status === "completed"
        ? "#dcfce7"
        : m.overall_status === "missed"
        ? "#fee2e2"
        : "#fef3c7",
    color:
      m.overall_status === "completed"
        ? "#166534"
        : m.overall_status === "missed"
        ? "#991b1b"
        : "#92400e"
  }}>
    {m.overall_status.toUpperCase()}
  </span>
</div>

      <h4>Today's Schedule</h4>

      {m.today_doses && m.today_doses.length > 0 ? (
        m.today_doses.map(d => (
          <div key={d.id} style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "6px"
          }}>
            <span>{d.dose_time}</span>

            {d.status === "taken" && (
              <span style={{color:"green"}}>🟢 Taken</span>
            )}

            {d.status === "missed" && (
              <span style={{color:"red"}}>🔴 Missed</span>
            )}

            {d.status === "pending" && (
              <span style={{color:"orange"}}>🟡 Pending</span>
            )}
          </div>
        ))
      ) : (
        <p style={{color:"#888"}}>No schedule today</p>
      )}

      {/* 👇 CAREGIVER REFILL BUTTON */}
      {openedByCaregiver && (
        <button
          onClick={() => navigate(`/refill-medicine/${m.id}`)}
          style={{
            background: "#f59e0b",
            color: "#fff",
            padding: "6px 12px",
            border: "none",
            borderRadius: "6px",
            marginRight: "6px",
            cursor: "pointer"
          }}
        >
          🔄 Refill
        </button>
      )}

      <div className="action-row">
        <button
          className="btn btn-pending"
          onClick={() => updateStatus(m.id, "pending")}
        >
          ⏳ Pending
        </button>

        <button
          className="btn btn-taken"
          disabled={m.status === "taken"}
          onClick={() => updateStatus(m.id, "taken")}
        >
          ✅ Taken
        </button>

        <button
          className="btn btn-missed"
          disabled={m.overall_status === "missed"}
          onClick={() => updateStatus(m.id, "missed")}
        >
          ❌ Missed
        </button>
      </div>

      <div className="action-row">
        <Link
  to={
    openedByCaregiver
      ? `/edit-medicine/${m.id}?patient=${patientId}&caregiver=1`
      : `/edit-medicine/${m.id}`
  }
  className="btn btn-edit"
>
  ✏️ Edit
</Link>

        <button
          className="btn btn-delete"
          onClick={() => handleDelete(m.id)}
        >
          🗑️ Delete
        </button>
      </div>

    </div>
  ))}
</div>
    </div>
    </>
  );
}
