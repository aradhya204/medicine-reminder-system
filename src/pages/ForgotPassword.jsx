import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState("email");
  const navigate = useNavigate();

  const sendRecovery = () => {
    if (!email) {
      alert("Please enter email or phone");
      return;
    }

    // ✅ Dummy OTP logic
    alert("OTP sent successfully!\nUse OTP: 123456");
    navigate("/verify-otp");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Forgot Password</h2>
        <p>Choose how you'd like to recover your account</p>

        <input
          type="text"
          placeholder="Enter Email or Phone"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <div style={styles.radioGroup}>
          <label>
            <input
              type="radio"
              checked={method === "email"}
              onChange={() => setMethod("email")}
            />{" "}
            Email
          </label>

          <label>
            <input
              type="radio"
              checked={method === "sms"}
              onChange={() => setMethod("sms")}
            />{" "}
            SMS
          </label>
        </div>

        <button onClick={sendRecovery} style={styles.button}>
          Send Recovery
        </button>

        <p style={styles.link} onClick={() => navigate("/")}>
          Back to login
        </p>
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */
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
    width: "360px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
  },
  radioGroup: {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "15px",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
  },
  link: {
    marginTop: "10px",
    color: "#2563eb",
    cursor: "pointer",
  },
};
