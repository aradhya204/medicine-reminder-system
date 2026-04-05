import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/api";

export default function Login() {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();


  const handleLogin = async () => {
    if (!role) {
      setMessage("⚠ Please select role before login");
      return;
    }

    try {
      const res = await api.post("/login", { email, password, role });

      if (res.data.success) {
        const user = res.data.user;
        // Store full user object in localStorage
  localStorage.setItem(
    "user",
    JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    })
  );

        

        if (user.role === "patient") {
          window.location.href = ("/dashboard");
        } else  if(user.role === "caregiver"){
            navigate("/caregiver");
          
        }
      } else {
        setMessage("Invalid email or password");
      }
    } catch (err) {
      setMessage("Server not responding...");
    }
  };

  return (
    <>
      {/* 👉 CSS inside component */}
      <style>{`
        .auth-container {
          background: linear-gradient(135deg, #b3c6ff, #7d97f4);
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .auth-box {
          width: 420px;
          padding: 30px 40px;
          background: #fff;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0px 10px 35px rgba(0, 0, 0, 0.18);
        }

        .auth-title {
          font-size: 32px;
          font-weight: bold;
          color: #0f1f4b;
        }

        .auth-sub {
          margin-bottom: 20px;
          font-size: 14px;
          color: #5b6c8a;
        }

        .auth-message {
          background: #ffdcdc;
          color: #cc0000;
          padding: 8px;
          margin-bottom: 15px;
          border-radius: 8px;
        }

        .role-section {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 10px;
        }

        .role-btn {
          border: none;
          padding: 10px 20px;
          border-radius: 12px;
          background: #e3e9ff;
          cursor: pointer;
          font-weight: 600;
        }

        .role-btn.active {
          background: #304ffe;
          color: white;
        }

        .auth-input {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          background: #eef2ff;
          border: none;
          outline: none;
          margin: 10px 0;
        }

        .auth-btn {
          width: 100%;
          padding: 12px;
          background: #304ffe;
          color: white;
          font-size: 18px;
          border-radius: 12px;
          margin-top: 10px;
          border: none;
          cursor: pointer;
        }

        .auth-btn:hover {
          background: #1e40ff;
        }

        .auth-links {
          margin-top: 12px;
          display: flex;
          justify-content: space-between;
        }

        .auth-links a {
          font-size: 14px;
          color: #304ffe;
          text-decoration: none;
        }

        .auth-links a:hover {
          text-decoration: underline;
        }
      `}</style>

      {/* UI */}
      <div className="auth-container">
        <div className="auth-box">
          <h2 className="auth-title">Login</h2>
          <p className="auth-sub">Continue to MedReminder</p>

          {message && <p className="auth-message">{message}</p>}

          <div className="role-section">
            <button
              className={`role-btn ${role === "patient" ? "active" : ""}`}
              onClick={() => setRole("patient")}
            >
              👤 Patient
            </button>
            <button
              className={`role-btn ${role === "caregiver" ? "active" : ""}`}
              onClick={() => setRole("caregiver")}
            >
              🧑‍⚕️ Caregiver
            </button>
          </div>

          <input
            type="email"
            className="auth-input"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="auth-input"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="auth-btn" onClick={handleLogin}>
            Sign In
          </button>

          <div className="auth-links">
            <a href="/signup">Create Account</a>
            <a href="/forgot-password">Forgot Password?</a>
          </div>
        </div>
      </div>
    </>
  );
}
