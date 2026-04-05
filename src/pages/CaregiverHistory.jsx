import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CaregiverHistory() {
  const [history, setHistory] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  
  const navigate = useNavigate();
  const caregiverId = JSON.parse(localStorage.getItem("user"))?.id;

  
  

  useEffect(() => {
  async function loadHistory() {
    try {
      const caregiverId =
        JSON.parse(localStorage.getItem("user"))?.id;

      const patientRes = await axios.get(
        `http://127.0.0.1:5000/caregiver/patient/${caregiverId}`
      );

      const patientId =
        patientRes.data?.patient_id || patientRes.data?.id;

      if (!patientId) {
        setHistory([]);
        return;
      }

      const historyRes = await axios.get(
        `http://127.0.0.1:5000/history/${patientId}`
      );

      setHistory(historyRes.data || []);
    } catch (err) {
      console.error(err);
      setHistory([]);
    }
  }

  loadHistory();
}, []);


  // ---------- BACK ----------
  const goBack = () => {
    if (user?.role?.toLowerCase() === "caregiver") {
      navigate("/caregiver");
    } else if (user?.role?.toLowerCase() === "patient") {
      navigate("/dashboard");
    } else {
      navigate(-1);
    }
  };

  // ---------- FETCH HISTORY ----------
  const fetchHistory = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:5000/caregiver/history/${caregiverId}`
      );
      
      setHistory(res.data || []);
    } catch (error) {
      console.error("Error fetching caregiver history:", error);
    }
  };

  useEffect(() => {
    if (caregiverId) fetchHistory();
  }, [caregiverId]);

  // ---------- DELETE SINGLE ----------
  const deleteHistory = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await axios.delete(`http://127.0.0.1:5000/delete_history/${id}`);
    fetchHistory();
  };

  // ---------- DELETE ALL ----------
  const deleteAllHistory = async () => {
    if (!window.confirm("Delete ALL history?")) return;

    // get linked patient
    const res = await axios.get(
      `http://127.0.0.1:5000/caregiver/patient/${caregiverId}`
    );

    if (!res.data?.id) {
      alert("No linked patient found");
      return;
    }

    await axios.delete(
      `http://127.0.0.1:5000/delete_all_history/${res.data.id}`
    );

    fetchHistory();
  };

  // ---------- STATUS COLOR ----------
  const statusColor = (status) => {
    if (status === "missed") return "red";
    if (status === "pending") return "orange";
    return "green";
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center" }}>Medicine History</h2>

      <div style={{ marginBottom: "15px", textAlign: "center" }}>
        <button
          onClick={goBack}
          style={{
            background: "black",
            color: "white",
            borderRadius: "5px",
            padding: "7px 12px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          ⬅ Back
        </button>

        <button
          onClick={deleteAllHistory}
          disabled={history.length === 0}
          style={{
            background: "red",
            color: "white",
            borderRadius: "5px",
            padding: "7px 12px",
            cursor: "pointer",
          }}
        >
          Delete All
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr style={{ background: "#e5e5e5" }}>
            <th style={{ padding: "10px" }}>Medicine</th>
            <th style={{ padding: "10px" }}>Date</th>
            <th style={{ padding: "10px" }}>Status</th>
            <th style={{ padding: "10px" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {history.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ padding: "20px" }}>
                No history found
              </td>
            </tr>
          ) : (
            history.map((item) => (
              <tr key={item.id} style={{ borderBottom: "1px solid #ccc" }}>
                <td>{item.medicine}</td>
                <td>{item.record_date}</td>
                <td
                  style={{
                    fontWeight: "bold",
                    color: statusColor(item.status),
                  }}
                >
                  {item.status}
                </td>
                <td>
                  <button
                    onClick={() => deleteHistory(item.id)}
                    style={{
                      background: "black",
                      color: "white",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
