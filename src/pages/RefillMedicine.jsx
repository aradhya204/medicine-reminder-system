import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function RefillMedicine() {
  const { id } = useParams();
  console.log("REFILL PAGE RECEIVED ID:", id);
  
  const caregiverId = JSON.parse(localStorage.getItem("user"))?.id;

  const [medicine, setMedicine] = useState(null);
  const [addedQty, setAddedQty] = useState("");
  const [alertAt, setAlertAt] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  // ---------------- LOAD MEDICINE ----------------
  useEffect(() => {
    api.get(`/get_medicine/${id}`)
      .then(res => setMedicine(res.data))
      .catch(() => {});
  }, [id]);

  console.log("REFILL UI MEDICINE:", medicine?.name, "ID:", id);

  // ---------------- LOAD HISTORY ----------------
  const loadHistory = async () => {
    try {
      const res = await api.get(`/refill_history/${id}`);

      console.log("HISTORY RESPONSE:", res.data);

      if (Array.isArray(res.data)) {
        setHistory(res.data);
      } else {
        setHistory([]);
      }

    } catch (err) {
      console.error("History load error:", err);
      setHistory([]);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [id]);

  // ---------------- REFILL ----------------
  const refill = async () => {
    if (!addedQty && !alertAt) {
      alert("Enter refill quantity");
      return;
    }

    try {
      setLoading(true);

      await api.put(`/refill_medicine/${id}`, {
        quantity: addedQty ? Number(addedQty) : null,
        low_stock_alert: alertAt ? Number(alertAt) : null,
        caregiver_id: caregiverId,
      });

      

      setAddedQty("");
      setAlertAt("");

      await loadHistory();

      alert("✅ Refill Successful");

    } catch (err) {
      console.error(err);
      alert("Refill failed");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- DELETE (FIXED) ----------------
  const deleteRefill = async (refillId) => {
    if (!window.confirm("Delete this refill entry?")) return;

    try {
      await api.delete(`/refill_entry/${refillId}`);  // ✅ FIXED
      setHistory(prev => prev.filter(h => h.id !== refillId));
    } catch {
      alert("Delete failed");
    }
  };

  // ---------------- RENAME (FIXED) ----------------
  const renameRefill = async (refillId) => {
    const note = prompt("Enter note / rename refill");
    if (!note) return;

    try {
      await api.put(`/refill_entry/${refillId}`, { note });  // ✅ FIXED
      setHistory(prev =>
        prev.map(h => h.id === refillId ? { ...h, note } : h)
      );
    } catch {
      alert("Rename failed");
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto" }}>

      {/* MEDICINE CARD */}
      <div style={{
        background: "#eef2ff",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "25px"
      }}>
        <h2>💊 Refill: {medicine?.name || "Medicine"}</h2>

        {medicine && (
          <>
            <p><b>Name:</b> {medicine.name}</p>
            <p><b>Current Stock:</b> {medicine.total_stock}</p>
          </>
        )}
      </div>

      {/* REFILL FORM */}
      <div style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        marginBottom: "30px"
      }}>
        <h3>➕ Add Stock</h3>

        <input
          type="number"
          placeholder="Added Quantity"
          value={addedQty}
          onChange={e => setAddedQty(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Alert when stock ≤"
          value={alertAt}
          onChange={e => setAlertAt(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={refill}
          disabled={loading}
          style={{
            background: "#2563eb",
            color: "white",
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          {loading ? "Adding..." : "Add Stock"}
        </button>
      </div>

      {/* HISTORY */}
      <div>
        <h3>📜 Refill History</h3>

        {history.length === 0 ? (
          <p style={{ color: "#666" }}>No refill history</p>
        ) : (
          history.map(h => (
            <div
              key={h.id}
              style={{
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "16px",
                marginBottom: "12px",
                position: "relative"
              }}
            >
              <div style={{ position: "absolute", top: "10px", right: "10px" }}>
                <select
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value === "rename") renameRefill(h.id);
                    if (e.target.value === "delete") deleteRefill(h.id);
                    e.target.value = "";
                  }}
                >
                  <option value="">⋮</option>
                  <option value="rename">✏ Rename</option>
                  <option value="delete">🗑 Delete</option>
                </select>
              </div>

              <p>➕ <b>Added:</b> {h.quantity}</p>
              <p>📦 <b>Total Stock:</b> {h.total_stock_after}</p>

              {h.note && (
                <p style={{ fontSize: "13px", color: "#374151" }}>
                  📝 {h.note}
                </p>
              )}

              <p style={{ fontSize: "12px", color: "#6b7280" }}>
                🕒 {h.refill_date}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};
