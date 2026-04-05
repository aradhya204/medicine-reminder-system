import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function CaregiverRefillHistory() {
  const { medicineId } = useParams();
  const [refillHistory, setRefillHistory] = useState([]);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:5000/refill_history/${medicineId}`)
      .then(res => setRefillHistory(res.data || []))
      .catch(() => setRefillHistory([]));
  }, [medicineId]);

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto" }}>
      <h2>Refill History</h2>

      {refillHistory.length === 0 ? (
        <p>No refill history found.</p>
      ) : (
        <table border="1" width="100%" cellPadding="8">
          <thead>
            <tr>
              <th>Date</th>
              <th>Added Qty</th>
              <th>Total Stock</th>
              <th>Caregiver</th>
            </tr>
          </thead>
          <tbody>
            {refillHistory.map((h, i) => (
              <tr key={i}>
                <td>{h.refill_date}</td>
                <td>+{h.quantity}</td>
                <td>{h.total_stock_after}</td>
                <td>{h.caregiver_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
