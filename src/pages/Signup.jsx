import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "patient" ,
    is_child: false
  });

  const [passwordStrength, setPasswordStrength] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isChild, setIsChild] = useState(false);

  const navigate = useNavigate();
  
  // Password Strength Checker (same)
  const checkPasswordStrength = (password) => {
    if (password.length < 6) return "Weak";

    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[@$!%*?&]/.test(password);

    let score = 0;
    if (hasUpper) score++;
    if (hasLower) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    if (score >= 3 && password.length >= 8) return "Strong";
    if (score >= 2) return "Medium";
    return "Weak";
  };
 
  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSignup = async (e) => {
  e.preventDefault();
  const { name, email, password, phone } = form;

  if (!name || !email || !password || !phone) {
    setError("⚠ All fields are required!");
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    setError("⚠ Phone must be 10 digits!");
    return;
  }

  try {
    const res = await axios.post("http://127.0.0.1:5000/signup", {
      ...form,
      is_child: isChild ? 1 : 0   // 👶 NEW PART (THIS IS THE KEY)
    });

    if (res.data.success) {
      setMessage("Signup Successful! Redirecting...");
      setError("");
      setTimeout(() => navigate("/login"), 1200);
    } else {
      setError(res.data.message);
    }
  } catch {
    setError("⚠ Server error!");
  }
};


  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Create Account</h1>

      {error && <p style={styles.error}>{error}</p>}
      {message && <p style={styles.success}>{message}</p>}

      {/* ⭐ NEW ROLE SELECT UI */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button
          style={{
            background: form.role === "patient" ? "#1e62d4" : "#ccc",
            color: "#fff",
            padding: "8px 15px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => setForm({ ...form, role: "patient" })}
        >
          👤 Patient
        </button>

        <button
          style={{
            background: form.role === "caregiver" ? "#1e62d4" : "#ccc",
            color: "#fff",
            padding: "8px 15px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => setForm({ ...form, role: "caregiver" })}
        >
          🧑‍⚕️ Caregiver
        </button>
      </div>
      {/* ---------------- */}

      <input
        name="name"
        type="text"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        name="email"
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        style={styles.input}
      />

      {form.password && (
        <p style={{ marginTop: "-5px", marginBottom: "5px" }}>
          Password Strength:
          <b
            style={{
              color:
                passwordStrength === "Strong"
                  ? "green"
                  : passwordStrength === "Medium"
                  ? "orange"
                  : "red",
            }}
          >
            {passwordStrength}
          </b>
        </p>
      )}

      <input
        name="phone"
        type="text"
        placeholder="Phone Number (10 digits)"
        value={form.phone}
        onChange={handleChange}
        style={styles.input}
      />
      {/* 👶 CHILD CHECK */}
      {form.role === "patient" && (
        <label style={{ marginTop: "10px", display: "block" }}>
          <input
            type="checkbox"
            checked={form.is_Child}
            onChange={(e) => setForm({...form, is_child:e.target.checked})}
          />{" "}
          👶 Child Patient (Caregiver Only)
        </label>
      )}

      <button onClick={handleSignup} style={styles.button}>
        Create Account
      </button>

    </div>
  );
}

const styles = {
  container: {
    width: "380px",
    margin: "auto",
    marginTop: "40px",
    padding: "25px",
    borderRadius: "12px",
    background: "#ffffff",
    boxShadow: "0 0 20px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "26px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #cfcfcf",
    background: "#f3f6ff",
    fontSize: "15px",
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontWeight: "bold",
  },
  success: {
    color: "green",
    fontWeight: "bold",
  },
};
