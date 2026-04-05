import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const verifyOtp = () => {
    if (!otp) {
      setError("Please enter OTP");
      return;
    }

    // 🔐 Dummy OTP check
    if (otp === "123456") {
      alert("OTP verified successfully");
      navigate("/reset-password");
    } else {
      setError("Invalid OTP. Please try again");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Verify OTP</h2>
        <p style={styles.text}>
          Enter the 6-digit OTP sent to your registered mobile/email
        </p>

        <input
          type="text"
          maxLength="6"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => {
            setOtp(e.target.value);
            setError("");
          }}
          style={styles.input}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button onClick={verifyOtp} style={styles.button}>
          Verify OTP
        </button>

        <p style={styles.hint}>Dummy OTP for demo: <b>123456</b></p>
      </div>
    </div>
  );
}

/* -------------------- Styles -------------------- */
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f2f6ff",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "10px",
  },
  text: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
  hint: {
    marginTop: "15px",
    fontSize: "13px",
    color: "#777",
  },
};
