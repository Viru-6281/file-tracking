import React, { useState } from "react";
import "./InwardSearch.css";

const InwardSearch = () => {
  const [formData, setFormData] = useState({
    invType: "AO",
    invNo: "",
    section: "CP Camp",
    seatNo: "",
    subject: "",
    year: "",
    fileNo: "",
    fromDate: new Date().toISOString().split("T")[0],
    toDate: new Date().toISOString().split("T")[0],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    alert("Search triggered!");
    console.log("Search Data:", formData);
  };

  return (
    <div className="inward-search-container">
      <h2>Search All Inwards Admin and Accounts Branch</h2>

      <form onSubmit={handleSearch} className="inward-search-form">
        {/* Inward No Row */}
        <div className="form-row">
          <label>Inv. No:</label>
          {/* <select
            name="invType"
            value={formData.invType}
            onChange={handleChange}
          >
            <option>AO</option>
            <option>BO</option>
            <option>CO</option>
          </select> */}
          <span></span>
          <input
            type="text"
            name="invNo"
            value={formData.invNo}
            onChange={handleChange}
          />

          {/* <label className="subject-label">Subject:</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="subject-input"
          />
          <button type="submit" className="search-btn">
            Search
          </button> */}
        </div>

        {/* Section / Seat No / Year / File No */}
        <div className="form-row">
          <label>Section:</label>
          <select
            name="section"
            value={formData.section}
            onChange={handleChange}
          >
            <option>CP Camp</option>
            <option>Admin Office</option>
            <option>Accounts</option>
          </select>

          <label>Seat No:</label>
          <input
            type="text"
            name="seatNo"
            value={formData.seatNo}
            onChange={handleChange}
          />

          <label>Year:</label>
          <input
            type="text"
            name="year"
            value={formData.year}
            onChange={handleChange}
          />

          <label>File No:</label>
          <input
            type="text"
            name="fileNo"
            value={formData.fileNo}
            onChange={handleChange}
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </div>


        {/* Inward Date Range */}
        <div className="form-row date-row">
          <label className="date-range-label">Inward Date Range:</label>
          <span>From:</span>
          <input
            type="date"
            name="fromDate"
            value={formData.fromDate}
            onChange={handleChange}
          />
          <span>To:</span>
          <input
            type="date"
            name="toDate"
            value={formData.toDate}
            onChange={handleChange}
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </div>
      </form>

      <div className="results-table">
        {/* Results area (like gray box in screenshot) */}
      </div>
    </div>
  );
};

export default InwardSearch;
