import { useState, useEffect } from "react";

export default function LinkPatient({ onLinkSuccess }) {

  const [patientEmail, setPatientEmail] = useState("");
  const [patientID, setPatientID] = useState("");
  const [linkedPatient, setLinkedPatient] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const caregiver_id = JSON.parse(localStorage.getItem("user"))?.id;

  // 🔹 Fetch already linked patient
  useEffect(() => {

    if (!caregiver_id) return;

    fetch(`http://localhost:5000/caregiver/patients/${caregiver_id}`)
      .then((res) => res.json())
      .then((data) => {

        // FIX: backend returns array
        if (data && data.length > 0) {
          setLinkedPatient({
            id: data[0].id,
            email: data[0].email
          });
        }

      })
      .catch(() => {});

  }, [caregiver_id]);


  // 🔗 Link patient
  const handleLink = async (e) => {

    e.preventDefault();
    setMessage("");

    if (!patientEmail && !patientID) {
      setMessage("⚠ Enter Email or Patient ID");
      return;
    }

    setLoading(true);

    try {

      const res = await fetch("http://localhost:5000/link_patient", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caregiver_id,
          patient_email: patientEmail,
          patient_id: patientID,
        }),
      });

      const data = await res.json();

      if (data.success) {

        setMessage("✅ Patient linked successfully!");

        setLinkedPatient({
          id: patientID,
          email: patientEmail
        });

        if (onLinkSuccess) onLinkSuccess(data);

      } else {
        setMessage("⚠ " + (data.message || "Unable to link"));
      }

    } catch {
      setMessage("❌ Server error");
    }

    setLoading(false);
  };


  // ❌ Unlink patient
  const handleUnlink = async () => {

    if (!window.confirm("Are you sure you want to remove this linked patient?"))
      return;

    try {

      const res = await fetch(
        `http://localhost:5000/unlink_patient/${caregiver_id}/${linkedPatient.id}`,
        { method: "DELETE" }
      );

      const data = await res.json();

      if (data.success) {
        setLinkedPatient(null);
        setMessage("✅ Linked patient removed");
      } else {
        setMessage("❌ Unable to remove linked patient");
      }

    } catch {
      setMessage("❌ Server error while unlinking");
    }
  };


  return (

    <div className="link-wrapper">

      <div className="link-card">

        <h2>🔗 Link Patient</h2>


        <div style={{display:"flex", gap:"10px", marginTop:"10px"}}>

<button
  onClick={handleUnlink}
  style={{
    flex:1,
    background:"#dc2626",
    color:"white",
    border:"none",
    padding:"10px",
    borderRadius:"8px",
    fontWeight:"bold",
    cursor:"pointer"
  }}
>
❌ Remove Patient
</button>

<button
  onClick={()=>setLinkedPatient(null)}
  style={{
    flex:1,
    background:"#4f46e5",
    color:"white",
    border:"none",
    padding:"10px",
    borderRadius:"8px",
    fontWeight:"bold",
    cursor:"pointer"
  }}
>
➕ Link New Patient
</button>

</div>
          

        {/* Message */}
        {message && (
          <div className="msg-box">
            {message}
          </div>
        )}


        {/* Form */}
        {!linkedPatient && (

          <form onSubmit={handleLink}>

            <label>Patient Email</label>

            <input
              type="email"
              placeholder="example@gmail.com"
              onChange={(e) => {
                setPatientEmail(e.target.value);
                setPatientID("");
              }}
            />

            <label>Patient ID</label>

            <input
              type="text"
              placeholder="Enter Patient ID"
              onChange={(e) => {
                setPatientID(e.target.value);
                setPatientEmail("");
              }}
            />

            <button
              type="submit"
              disabled={loading}
              className="link-btn"
            >
              {loading ? "⏳ Linking..." : "🔗 Link Patient"}
            </button>
            
          </form>

        )}


        <button
          onClick={() => onLinkSuccess(null)}
          className="back-btn"
        >
          ⬅ Back to Dashboard
        </button>

      </div>


      {/* CSS */}
      <style>{`

      .link-wrapper{
        min-height:100vh;
        background:linear-gradient(135deg,#e0e7ff,#f8fafc);
        display:flex;
        justify-content:center;
        align-items:center;
        font-family:Arial,sans-serif;
      }

      .link-card{
        width:420px;
        background:white;
        border-radius:14px;
        padding:25px;
        box-shadow:0 10px 25px rgba(0,0,0,0.15);
      }

      h2{
        text-align:center;
        color:#4f46e5;
        margin-bottom:20px;
      }

      label{
        font-weight:600;
        display:block;
        margin-top:10px;
      }

      input{
        width:100%;
        padding:10px;
        margin-top:5px;
        margin-bottom:15px;
        border-radius:8px;
        border:1px solid #ccc;
      }

      .link-btn{
        width:100%;
        background:#4f46e5;
        color:white;
        padding:12px;
        border:none;
        border-radius:10px;
        font-weight:bold;
        cursor:pointer;
      }

      .unlink-btn{
        width:100%;
        background:#dc2626;
        color:white;
        padding:10px;
        border:none;
        border-radius:8px;
        font-weight:bold;
        cursor:pointer;
        margin-top:10px;
      }

      .linked-box{
        background:#ecfdf5;
        border:1px solid #22c55e;
        padding:15px;
        border-radius:10px;
        margin:18px 0;
      }

      .msg-box{
        padding:8px;
        border-radius:6px;
        margin-bottom:12px;
        text-align:center;
        font-weight:bold;
        background:#eef2ff;
      }

      .back-btn{
        margin-top:20px;
        width:100%;
        background:transparent;
        border:none;
        color:#1e3a8a;
        text-decoration:underline;
        cursor:pointer;
        font-weight:bold;
      }

      `}</style>

    </div>

  );

}