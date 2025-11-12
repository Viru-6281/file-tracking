import React, { useState } from "react";
import "./OutwardAdmin.css";

const OutwardAdmin = () => {
  const [formData, setFormData] = useState({
    outwardNo: "OW31177",
    inwardNo: "AO/",
    dispatchTo: "CP Camp",
    date: new Date().toISOString().split("T")[0],
    remarks: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleClear = () => {
    setFormData({
      outwardNo: "",
      inwardNo: "",
      dispatchTo: "",
      date: new Date().toISOString().split("T")[0],
      remarks: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Outward Form Submitted Successfully!");
    console.log("Outward Data:", formData);
  };

  return (
    <div className="outward-container">
      <div className="outward-card">
        <h2>ADMIN BRANCH</h2>

        <form onSubmit={handleSubmit}>
          {/* Outward No / Inward No / Date */}
          <div className="form-row">
            <label>Outward No :</label>
            <input
              type="text"
              name="outwardNo"
              value={formData.outwardNo}
              onChange={handleChange}
              className="outward-no"
            />

            <label>Inward No :</label>
            <input
              type="text"
              name="inwardNo"
              value={formData.inwardNo}
              onChange={handleChange}
              className="inward-no"
            />

            <label>Date :</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          {/* Dispatch To */}
          <div className="form-row">
            <label>Dispatch To :</label>
            <select
              name="dispatchTo"
              value={formData.dispatchTo}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="CP Camp">CP Camp</option>
              <option value="Admin Office">Admin Office</option>
              <option value="Accounts">Accounts</option>
              <option value="HQ">HQ</option>
            </select>
          </div>

          {/* Remarks */}
          <div className="form-row">
            <label>Remarks :</label>
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              rows="3"
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="outward-buttons">
            <button type="submit">ADD</button>
            <button type="button" className="clear-btn" onClick={handleClear}>
              CLEAR
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OutwardAdmin;