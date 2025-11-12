import React, { useState } from "react";
import Header from "../components/Header";
import "./HomePage.css";
import { useNavigate, Outlet, useLocation } from "react-router-dom";

const HomePage = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const handleSelect = (page) => {
    setActiveDropdown(null);
    navigate(`/home/${page}`);
  };

  const handleExit = () => {
    setActiveDropdown(null);
    navigate("/");
  };

  // 👇 Check if user is in the base /home route
  const isBaseHome = location.pathname === "/home";

  return (
    <>
      <Header />
      <div className="home-container">
        {/* Show navigation bar only on /home */}
        {isBaseHome && (
          <nav>
            {[
              { label: "Inward", key: "inward", items: ["Admin Branch", "Accounts Branch", "Search Inward"] },
              { label: "Outward", key: "outward", items: ["Admin Branch", "Accounts Branch", "Print Outward Admin","Print Outward Accounts "] },
              { label: "File Status", key: "status", items: ["Admin Branch", "Accounts Branch"] },
              { label: "Pending Files", key: "pending", items: ["Admin Branch", "Accounts Branch"] },
              { label: "Tappal", key: "tappal", items: ["Tappal Inward", "Tappal Dispatch", "Tappal Search", "Pending Tappal", "Print Tappal"] },
              { label: "Admin", key: "admin", items: ["Admin Login"] },
            ].map((menu) => (
              <div className="dropdown" key={menu.key}>
                <button onClick={() => toggleDropdown(menu.key)}>{menu.label}</button>
                {activeDropdown === menu.key && (
                  <div className="dropdown-content">
                  {menu.items.map((item, index) => (
                  <button
                 key={index}
                 onClick={() =>
                  handleSelect(
                   `${menu.key}/${item.trim().toLowerCase().replace(/\s+/g, "-")}`
      )
    }
  >
    {item}
  </button>
))}
                  </div>
                )}
              </div>
            ))}
            <button className="exit-button" onClick={handleExit}>
              Exit
            </button>
          </nav>
        )}

        <main>
          {/* 👇 Show welcome message only in base route */}
          {isBaseHome ? (
            <h2>Welcome to the File Tracking System Dashboard</h2>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </>
  );
};
export default HomePage;
