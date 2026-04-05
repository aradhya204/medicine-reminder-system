import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import LinkPatient from "./LinkPatient";

export default function CaregiverDashboard() {

  const navigate = useNavigate();
  const location = useLocation();

  const caregiver_id = JSON.parse(localStorage.getItem("user"))?.id;

  const [patients, setPatients] = useState([]);
  const [patient, setPatient] = useState(null);
  const [showLinkPage, setShowLinkPage] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // listen message from iframe
  useEffect(() => {

    const handleMessage = (event) => {
      if (event.data === "refreshDashboard") {
        setRefreshKey(prev => prev + 1);
      }
    };

    window.addEventListener("message", handleMessage);

    return () => window.removeEventListener("message", handleMessage);

  }, []);


  // load linked patients
  useEffect(() => {

    if (!caregiver_id) return;

    fetch(`http://127.0.0.1:5000/caregiver/patients/${caregiver_id}`)
      .then(res => res.json())
      .then(data => {

        setPatients(data || []);

        if (data.length > 0) {
          setPatient({
            id: data[0].id,
            email: data[0].email
          });
        }

      });

  }, [caregiver_id]);


  // open link page
  if (showLinkPage) {
    return <LinkPatient onLinkSuccess={() => window.location.reload()} />;
  }


  // no patient linked
  if (!patient) {
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h1>Caregiver Dashboard</h1>

        <p>No patient linked yet</p>

        <button
          onClick={() => setShowLinkPage(true)}
          style={{
            padding: "10px 20px",
            marginTop: "20px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          + Link Patient
        </button>
      </div>
    );
  }


  // main dashboard
  return (

    <div style={{ padding: "30px" }}>

      <h1 style={{ textAlign: "center" }}>Caregiver Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          marginBottom: "20px"
        }}
      >

        <button onClick={() => setShowLinkPage(true)}>
          + Link Patient
        </button>

      </div>


      {patients.length > 1 && (

        <select
          value={patient.id}
          onChange={(e) =>
            setPatient(patients.find(p => p.id == e.target.value))
          }
        >
          {patients.map(p => (
            <option key={p.id} value={p.id}>
              {p.email}
            </option>
          ))}
        </select>

      )}


      <div style={{ marginTop: "20px" }}>

        <iframe
          key={`dashboard-${patient.id}-${refreshKey}`}
          src={`/dashboard?patient=${patient.id}&caregiver=1`}
          style={{
            width: "100%",
            height: "600px",
            border: "none",
            display: "block"
          }}
          title="Patient Dashboard"
        />

      </div>

    </div>

  );
}