import React from "react";
import "./Header.css";
import logo from "../assets/logo.png.png";

const Header = () => (
  <header className="header">
    <img src={logo} alt="Logo" className="logo" />
    <div className="header-text">
      <h1>File Tracking System</h1>
      <h2>Office of Joint Commissioner of Police, Hyderabad</h2>
    </div>
  </header>
);

export default Header;
