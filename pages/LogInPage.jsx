// src/pages/LogInPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import "./LoginPage.css";

const LogInPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:6000";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const text = await res.text();
      let data;
      try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }

      if (res.status === 404) {
        // user not found: go to register with username prefilled
        navigate("/register", { state: { username } });
        return;
      }

      if (!res.ok) {
        setError(data?.message || `Login failed (status ${res.status})`);
        return;
      }

      localStorage.setItem("authToken", data.token);
      // navigate to your home/dashboard page
      navigate("/home");
    } catch (err) {
      console.error("Network/login error:", err);
      setError("Network error — check backend.");
    }
  };

  return (
    <>
      <Header />
      <div className="login-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" required />
          <button type="submit">Login</button>
          {error && <p className="error-message">{error}</p>}
        </form>
        <p>Don't have an account? <button onClick={() => navigate("/register")}>Register</button></p>
      </div>
    </>
  );
};

export default LogInPage;
