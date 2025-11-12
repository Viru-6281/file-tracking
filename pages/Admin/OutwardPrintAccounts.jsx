import React, { useState, useRef } from "react";
import "./OutwardPrintAdmin.css";

const OutwardPrintAccount = () => {
  const [fromNo, setFromNo] = useState("");
  const [toNo, setToNo] = useState("");
  const [hasResult, setHasResult] = useState(false);
  const printRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fromNo || !toNo) {
      alert("Please enter both From and To numbers!");
      return;
    }
    setHasResult(true);
  };
  const handlePrint = () => {
    if (!hasResult) {
      alert("No data to print!");
      return;
    }
    const printContent = printRef.current.innerHTML;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Outward Accounts Branch</title>
          <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 20px; }
            h3 { text-align: center; color: #003366; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th, td { border: 1px solid #999; padding: 8px; text-align: left; font-size: 14px; }
            th { background-color: #eaeaea; }
          </style>
        </head>
        <body>
          <h3>Outward Accounts Branch Report</h3>
          ${printContent}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <>
      {/* 🔹 Header */}
      <header>
        <h2>Outward Accounts Portal</h2>
      </header>

      {/* 🔹 Fixed main content */}
      <div className="print-container">
        <div className="print-card">
          <h3 className="branch-title">Outward Accounts</h3>
          <h4 className="sub-branch">Print Outward Accounts Branch</h4>
          <form className="print-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Outward From No.</label>
              <input
                type="text"
                value={fromNo}
                onChange={(e) => setFromNo(e.target.value)}
                required
              />
              <label>Outward To No.</label>
              <input
                type="text"
                value={toNo}
                onChange={(e) => setToNo(e.target.value)}
                required
              />
              <button type="submit" className="submit-btn">
                SUBMIT
              </button>
            </div>
          </form>
          {/* 🔹 Result box always visible */}
          <div className="result-box" ref={printRef}>
            {hasResult ? (
              <div className="placeholder-text">
                <p>
                  Results from OW{fromNo} to OW{toNo} will appear here.
                </p>
              </div>
            ) : (
              <p className="no-records">No records found.</p>
            )}
          </div>
          {/* 🔹 Print button (only after results) */}
          {hasResult && (
            <div className="print-btn-container">
              <button className="print-btn" onClick={handlePrint}>
                PRINT
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default OutwardPrintAccount;
