import React, { useState } from "react";
import api from "../api/axios";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function AddMedicine() {

  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search || "");
  const isCaregiver = params.get("caregiver") === "1";

  const patient_id =
    params.get("patient") ||
    JSON.parse(localStorage.getItem("user"))?.id;

  /* ================= STATES ================= */

  const [ocrMeds, setOcrMeds] = useState([]);
  const [manualMeds, setManualMeds] = useState([
    { name: "", dose: "", time: "", duration: 1 }
  ]);

  const [scannedText, setScannedText] = useState("");
  const [med_date, setMedDate] = useState(new Date());
  const [preAlerts, setPreAlerts] = useState("");
  const [alarm, setAlarm] = useState(true);
  const [channel, setChannel] = useState("all");

  /* ================= OCR ================= */

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/scan_medicine",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (!res.data || !res.data.medicines) {
        alert("No medicines detected");
        return;
      }

      const convertedMeds = res.data.medicines.map((m) => ({
        ...m,
        time: m.time || "09:00 AM",
        date: new Date(),
        duration: m.duration_days || 1,
        preAlert: ""
      }));

      setOcrMeds(convertedMeds);
      setScannedText("Detected");

    } catch {
      alert("OCR failed");
    }
  };

  /* ================= MANUAL ================= */

  const addManualMedicine = () => {
    setManualMeds([
      ...manualMeds,
      { name: "", dose: "", time: "", duration: 1 }
    ]);
  };

  const handleManualChange = (index, field, value) => {
    const updated = [...manualMeds];
    updated[index][field] = value;
    setManualMeds(updated);
  };

  const removeManualMedicine = (index) => {
    if (manualMeds.length === 1) return;
    const updated = manualMeds.filter((_, i) => i !== index);
    setManualMeds(updated);
  };

  /* ================= SAVE ================= */

  const handleSave = async () => {
    try {

      if (ocrMeds.length > 0) {
        for (let m of ocrMeds) {
          await api.post("/add_medicine", {
            patient_id,
            name: m.name,
            dose: m.dose,
            time: m.time,
            med_date: m.date,
            duration: parseInt(m.duration) || 1,
            preAlerts: m.preAlert || "",
            alarm,
            channel
          });
        }
      } else {
        for (let m of manualMeds) {
          if (!m.name || !m.dose) continue;

          await api.post("/add_medicine", {
            patient_id,
            name: m.name,
            dose: m.dose,
            time: m.time,
            med_date,
            duration: parseInt(m.duration) || 1,
            preAlerts,
            alarm,
            channel
          });
        }
      }

      alert("Medicines added successfully!");

      navigate(
        isCaregiver
          ? `/dashboard?patient=${patient_id}&caregiver=1`
          : "/dashboard"
      );

    } catch {
      alert("Failed to add medicine");
    }
  };

  /* ================= UI ================= */

  return (
    <>
  <style>{`
    .page-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #e0f2ff, #dbeafe);
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 40px;
      font-family: 'Segoe UI', Arial, sans-serif;
    }

    .form-card {
      background: #ffffff;
      width: 550px;
      padding: 35px 40px;
      border-radius: 20px;
      box-shadow: 0 15px 40px rgba(37, 99, 235, 0.15);
    }

    h1 {
      text-align: center;
      color: #1e40af;
      margin-bottom: 25px;
    }

    input,
    select {
      width: 100%;
      padding: 12px;
      margin-bottom: 15px;
      border-radius: 12px;
      border: 1px solid #cbd5e1;
      font-size: 14px;
      transition: all 0.25s ease;
    }

    input:focus,
    select:focus {
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
      outline: none;
    }

    button {
      padding: 10px 16px;
      border-radius: 10px;
      border: none;
      font-weight: 600;
      cursor: pointer;
      transition: 0.25s ease;
    }

    button:hover {
      transform: translateY(-2px);
    }

    button[type="submit"],
    .save-btn {
      width: 100%;
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
      font-size: 16px;
      margin-top: 10px;
    }

    button[type="submit"]:hover,
    .save-btn:hover {
      background: linear-gradient(135deg, #1d4ed8, #1e3a8a);
    }

    .add-btn {
      background: #eff6ff;
      border: 2px dashed #2563eb;
      color: #1e40af;
      width: 100%;
      margin-bottom: 15px;
    }

    .remove-btn {
      background: #fee2e2;
      color: #b91c1c;
      width: 100%;
      margin-bottom: 15px;
    }

    label {
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      margin-bottom: 5px;
      display: block;
    }

    .checkbox-row {
      display: flex;
      align-items: center;
      margin-bottom: 15px;
    }

    .checkbox-row input {
      margin-right: 8px;
    }
    `}</style>

    <div className="page-container">
      <div className="form-card">

        <h2 className="title">Add Medicine</h2>
        {isCaregiver && patient_id && (
  <div
    style={{
      background: "#e8f0ff",
      padding: "12px",
      borderRadius: "6px",
      marginBottom: "15px",
      fontSize: "14px",
    }}
  >
    Adding medicine for Patient ID: <b>{patient_id}</b>
  </div>
)}
       <label className="input-label">Upload Medicine Image (OCR)</label>

          <input
            type="file"
            accept="image/*"
            className="ocr-upload-box"
            onChange={handleImageUpload}
          />

          <div className="ocr-hint">
            Upload a medicine strip or prescription image
          </div>


        {scannedText && (
            <div className="ocr-success">
              ✔ Medicine detected from image
            </div>
          )}

        {/* ================= OCR MODE ================= */}
        {ocrMeds.map((med, index) => (
          <div key={index} style={{ marginBottom: "20px" }}>

            <input
              className="input-box"
              placeholder="Medicine Name"
              value={med.name || ""}
              onChange={(e) => {
                const updated = [...ocrMeds];
                updated[index].name = e.target.value;
                setOcrMeds(updated);
              }}
            />

           <label className="input-label">Dose</label>
    <input
      className="input-box"
      value={med.dose || ""}
      onChange={(e) => {
        const updated = [...ocrMeds];
        updated[index].dose = e.target.value;
        setOcrMeds(updated);
      }}
    />


    <label className="input-label">Time</label>
    <input
      className="input-box"
      value={med.time || ""}
      onChange={(e) => {
        const updated = [...ocrMeds];
        updated[index].time = e.target.value;
        setOcrMeds(updated);
      }}
      placeholder="09:00 AM or 09:00 AM, 09:00 PM"
    />


            <label className="input-label">Date</label>
    <DatePicker
      selected={med.date ? new Date(med.date) : null}
      onChange={(d) => {
        const updated = [...ocrMeds];
        updated[index].date = d;
        setOcrMeds(updated);
      }}
      dateFormat="dd-MM-yyyy"
      minDate={new Date()}
      className="input-box"
      placeholderText="dd-mm-yyyy"
    />
    <div style={{ marginBottom: "15px" }}>
  <label>Duration (in days)</label>
  <input
    type="number"
    min="1"
   value={med.duration || 1}
onChange={(e) => {
  const updated = [...ocrMeds];
  updated[index].duration = e.target.value;
  setOcrMeds(updated);
}}
    style={{
      width: "100%",
      padding: "8px",
      borderRadius: "6px",
      border: "1px solid #ccc"
    }}
  />
</div>

    {/* 🔥 ADD THIS ALERT FIELD */}
    <label className="input-label">Pre Alert (min)</label>
    <input
      className="input-box"
      value={med.preAlert || ""}
      onChange={(e) => {
        const updated = [...ocrMeds];
        updated[index].preAlert = e.target.value;
        setOcrMeds(updated);
      }}
      placeholder="example: 15,30"
    />

    <hr />
  </div>
))}



        {/* ================= MANUAL MODE ================= */}
        {ocrMeds.length === 0 &&
          manualMeds.map((med, index) => (
            <div key={index}>
              
              <label className="input-label">Medicine name</label>
              <input
                className="input-box"
                placeholder="Medicine Name"
                value={med.name}
                onChange={(e) =>
                  handleManualChange(index, "name", e.target.value)
                }
              />
              <label className="input-label">Dose</label>
              <input
                className="input-box"
                placeholder="Dose"
                value={med.dose}
                onChange={(e) =>
                  handleManualChange(index, "dose", e.target.value)
                }
              />
              <label className="input-label">Time</label>
              <input
                className="input-box"
                placeholder="Time"
                value={med.time}
                onChange={(e) =>
                  handleManualChange(index, "time", e.target.value)
                }
              />
              <label className="input-label">Duration</label>
              <input
                className="input-box"
                type="number"
                min="1"
                value={med.duration}
                onChange={(e) =>
                  handleManualChange(index, "duration", e.target.value)
                }
              />
              <DatePicker
          selected={med_date}
          onChange={(d) => setMedDate(d)}
          className="input-box"
        />
              <label className="input-label">Pre Alert (min)</label>
    <input
      className="input-box"
      value={preAlerts}
      onChange={(e) => setPreAlerts(e.target.value)}
      placeholder="example:15,30"
      />
      
        
      <label className="input-label">Notification Channel</label>
          <select
            className="select-box"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
          >
            <option value="all">All (WhatsApp + SMS + Call)</option>
            <option value="whatsapp">WhatsApp Only</option>
            
          </select>

              <button
                type="button"
                className="remove-btn"
                onClick={() => removeManualMedicine(index)}
              >
                ✕ Remove
              </button>
              
            </div>
          ))}

        {ocrMeds.length === 0 && (
          <button className="add-btn" onClick={addManualMedicine}>
            + Add Another Medicine
          </button>
        )}

        <div style={{
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "15px"
}}>
  <input
    type="checkbox"
    name="enable_alarm"
    style={{
      width: "16px",
      height: "16px",
      cursor: "pointer"
    }}
  />
  <label style={{
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer"
  }}>
    Enable Alarm
  </label>
</div>


        <button className="save-btn" onClick={handleSave}>
          Save
        </button>

      </div>
    </div>
    </>
  );
}