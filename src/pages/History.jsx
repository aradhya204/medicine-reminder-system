import React, { useEffect, useState } from "react";
import axios from "axios";
import api from "../api/axios";

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function History() {
  const [history, setHistory] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);

const isCaregiver = params.get("caregiver") === "1";
const patientFromQuery = params.get("patient");

const user = JSON.parse(localStorage.getItem("user"));

const patientId =
  params.get("patient") || user?.id;;

  
useEffect(() => {
  if (!patientId) return;

  api.get(`/history/${patientId}`)
    .then(res => setHistory(res.data))
    .catch(err => console.error(err));
}, [patientId]);

  
  


  // ---------------- FETCH HISTORY ----------------
  const fetchHistory = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:5000/history/${patientId}`
      );
      setHistory(res.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    if (patientId) {
      fetchHistory();
    }
  }, [patientId]);

  // ---------------- DELETE SINGLE ----------------
  const deleteRecord = async (id) => {
    if (!window.confirm("Delete this history record?")) return;
    await axios.delete(`http://127.0.0.1:5000/delete_history/${id}`);
    fetchHistory();
  };

  // ---------------- DELETE ALL ----------------
  const deleteAllHistory = async () => {
    if (!window.confirm("Delete ALL history?")) return;
    await axios.delete(
      `http://127.0.0.1:5000/delete_all_history/${patientId}`
    );
    fetchHistory();
  };

  // ---------------- DATE FILTER LOGIC ----------------
  const filteredHistory = history.filter((h) => {

  const historyDate = new Date(h.record_date).getTime();

  const from = fromDate ? new Date(fromDate).getTime() : null;
  const to = toDate
    ? new Date(new Date(toDate).setHours(23,59,59,999)).getTime()
    : null;

  if (from && historyDate < from) return false;
  if (to && historyDate > to) return false;

  return true;
});

  return (
    <>
      {/* ---------------- CSS ---------------- */}
      <style>{`
        .history-container {
          padding: 30px;
          max-width: 1100px;
          margin: auto;
          font-family: Arial, sans-serif;
        }
        .history-title {
          text-align: center;
          font-size: 28px;
          margin-bottom: 15px;
        }
        .history-actions {
          text-align: center;
          margin-bottom: 20px;
        }
        .btn {
          padding: 8px 14px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-weight: bold;
          margin: 0 6px;
        }
        .btn-back { background: black; color: white; }
        .btn-delete-all { background: red; color: white; }
        table {
          width: 100%;
          border-collapse: collapse;
          text-align: center;
        }
        thead { background: #e6e6e6; }
        th, td {
          padding: 12px;
          border-bottom: 1px solid #ccc;
        }
        .status-missed { color: red; font-weight: bold; }
        .status-taken { color: green; font-weight: bold; }
        .status-pending { color: orange; font-weight: bold; }
        .btn-delete {
          background: black;
          color: white;
          padding: 6px 12px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
        }
      `}</style>

      {/* ---------------- UI ---------------- */}
      <div className="history-container">
        <h2 className="history-title">Medicine History</h2>

        <div className="history-actions">
          <button className="btn btn-back" onClick={() => navigate(-1)}>
            ⬅ Back
          </button>
          <button className="btn btn-delete-all" onClick={deleteAllHistory}>
            Delete All
          </button>
        </div>

        {/* -------- DATE FILTER UI -------- */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <label>
            From:
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              style={{ margin: "0 10px" }}
            />
          </label>

          <label>
            To:
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              style={{ margin: "0 10px" }}
            />
          </label>

          <button
            className="btn"
            style={{ background: "#2563eb", color: "white" }}
            onClick={() => {
              setFromDate("");
              setToDate("");
            }}
          >
            Clear Filter
          </button>
        </div>

        {/* -------- TABLE -------- */}
        {filteredHistory.length === 0 ? (
          <p style={{ textAlign: "center" }}>No history available</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.map((h) => (
                <tr key={h.id}>
                  <td>{h.medicine}</td>
                  <td>
                    {new Date(h.record_date).toLocaleDateString("en-GB")}
                  </td>
                  <td className={`status-${h.status}`}>{h.status}</td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => deleteRecord(h.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
