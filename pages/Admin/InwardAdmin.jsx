import React, { useState } from "react";
import "./InwardAdmin.css";

const InwardAdmin = () => { 
  const [formData, setFormData] = useState({
    inwardNo: "",
    date: new Date().toISOString().split("T")[0],
    section: "CP Camp",
    seatNo: "",
    fileNo: "",
    year: "",
    receivedFrom: "CP Camp",
    subject: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleClear = () => {
    setFormData({
      inwardNo: "",
      date: new Date().toISOString().split("T")[0],
      section: "",
      seatNo: "",
      fileNo: "",
      year: "", 
      receivedFrom: "",
      subject: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully!");
    console.log("Submitted Data:", formData);
  };

  return (
    <div className="inward-container">
      <div className="inward-card">
        <h2>New Receipts Admin Branch</h2>

        <form onSubmit={handleSubmit}>
          {/* Inward No and Date */}
          <div className="form-row">
            <label>Inward No :</label>
            <span className="inward-no">{formData.inwardNo}</span>
            <label className="date-label">Date :</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          {/* Section */}
          <div className="form-row">
            <label>Section :</label>
            <select
              name="section"
              value={formData.section}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="CP Camp">CP Camp</option>
              <option value="Admin Office">Admin Office</option>
              <option value="Accounts">Accounts</option>
            </select>
          </div>
          {/* Seat No */}
          <div className="form-row">
            <label>Seat No :</label>
            <input
              type="text"
              name="seatNo"
              value={formData.seatNo}
              onChange={handleChange}
            />
          </div>
          {/* File No */}
          <div className="form-row">
            <label>File No :</label>
            <input
              type="text"
              name="fileNo"
              value={formData.fileNo}
              onChange={handleChange}
            />
          </div>
          {/* Year */}
          <div className="form-row">
            <label>Year :</label>
            <input
              type="text"
              name="year"
              value={formData.year}
              onChange={handleChange}
            />
          </div>
          {/* Received From */}
          <div className="form-row">
            <label>Received From :</label>
            <select
              name="receivedFrom"
              value={formData.receivedFrom}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="CP Camp">CP Camp</option>
              <option value="Admin Office">Admin Office</option>
              <option value="Accounts">Accounts</option>
            </select>
          </div>
          {/* Subject */}
          <div className="form-row">
            <label>Subject :</label>
            <textarea
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              rows="3"
            ></textarea>
          </div>
          {/* Buttons */}
          <div className="inward-buttons">
            <button type="submit">SUBMIT</button>
            <button type="button" className="clear-btn" onClick={handleClear}>
              CLEAR
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InwardAdmin;
