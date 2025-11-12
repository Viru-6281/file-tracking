// src/pages/RegistrationPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import "./LoginPage.css";

const RegistrationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const prefilled = (location.state && location.state.username) || "";

  const [username, setUsername] = useState(prefilled);
  const [password, setPassword] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:6000";

  useEffect(() => {
    if (prefilled) setUsername(prefilled);
  }, [prefilled]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, fullname, email }),
      });

      const json = await res.json();
      if (!res.ok) {
        setError(json?.message || "Registration failed");
        setLoading(false);
        return;
      }

      if (json?.token) localStorage.setItem("authToken", json.token);
      // registration success — redirect to login or home
      navigate("/"); // go to login page
    } catch (err) {
      console.error("Register error:", err);
      setError("Network error. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="login-container">
        <h2>Create account</h2>
        <form onSubmit={handleRegister}>
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" required />
          <input value={fullname} onChange={(e) => setFullname(e.target.value)} placeholder="Full name (optional)" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email (optional)" />
          <button type="submit" disabled={loading}>{loading ? "Creating..." : "Register"}</button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </>
  );
};

export default RegistrationPage;
