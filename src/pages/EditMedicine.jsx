import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";

export default function EditMedicine() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [time, setTime] = useState("");
  const [preAlerts, setPreAlerts] = useState("");
  const [alarm, setAlarm] = useState(true);
  const [med_date, setMedDate] = useState("");

  // LOAD MEDICINE DATA
  useEffect(() => {
    api.get(`/get_medicine/${id}`).then((res) => {
      const m = res.data;
      setName(m.name || "");
      setDose(m.dose || "");
      setTime(m.time || "");
      setPreAlerts(m.pre_alerts || "");
      setAlarm(m.alarm === 1);
      setMedDate(m.med_date || "");
    });
  }, [id]);

  const updateMedicine = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const loggedUser = user?.role === "caregiver" ? user.id : null;

  // ✅ FIX: format date BEFORE fetch
  const formattedDate = med_date
    ? new Date(med_date).toISOString().split("T")[0]
    : null;

  fetch(`http://localhost:5000/update_medicine/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      caregiver_id: loggedUser,
      name,
      dose,
      time,
      med_date: formattedDate,   // ✅ correct format
      preAlerts,
      alarm
    })
  })
    .then(res => res.json())
.then(data => {
  if (data.success) {
    alert("Medicine updated successfully!");

    const params = new URLSearchParams(location.search);
    const isCaregiver = params.get("caregiver") === "1";
    const patientId = params.get("patient");

    if (isCaregiver && patientId) {
      window.parent.postMessage("refreshDashboard", "*");

      navigate(`/dashboard?patient=${patientId}&caregiver=1`, { replace: true });

    } else {
      navigate("/dashboard", { replace: true });
    }

  } else {
    alert(data.message || "Update failed");
  }
})
.catch(() => alert("Error updating medicine!"));
};


  return (
    <>
      <style>{`
        .edit-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f4f7ff;
          padding: 30px;
        }

        .edit-card {
          width: 480px;
          background: white;
          padding: 35px;
          border-radius: 20px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
        }

        .edit-title {
          text-align: center;
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 25px;
        }

        .input-label {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 6px;
          display: block;
        }

        .input-box {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #ccc;
          margin-bottom: 20px;
          font-size: 15px;
        }

        .checkbox-row {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
        }

        .update-btn {
          width: 100%;
          padding: 12px;
          background: #1976d2;
          color: white;
          font-size: 16px;
          border: none;
          border-radius: 10px;
          cursor: pointer;
        }
      `}</style>

      <div className="edit-page">
        <div className="edit-card">
          <h2 className="edit-title">Edit Medicine</h2>

          <label className="input-label">Medicine name</label>
          <input
            className="input-box"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="input-label">Dose</label>
          <input
            className="input-box"
            value={dose}
            onChange={(e) => setDose(e.target.value)}
          />

          <label className="input-label">Time</label>
          <input
            className="input-box"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <label className="input-label">Pre Alerts</label>
          <input
            className="input-box"
            value={preAlerts}
            onChange={(e) => setPreAlerts(e.target.value)}
          />

          <label className="input-label">Medicine Date</label>
          <input
            type="date"
            className="input-box"
            value={med_date}
            onChange={(e) => setMedDate(e.target.value)}
          />

          <div className="checkbox-row">
            <input
              type="checkbox"
              checked={alarm}
              onChange={() => setAlarm(!alarm)}
            />
            <span style={{ marginLeft: "10px" }}>Enable Alarm</span>
          </div>

          <button className="update-btn" onClick={updateMedicine}>
            Update Medicine
          </button>
        </div>
      </div>
    </>
  );
}
