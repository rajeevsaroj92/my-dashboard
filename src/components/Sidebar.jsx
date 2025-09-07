import React, { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { FaHome, FaCog, FaUser } from "react-icons/fa";

function Sidebar({isOpen}) {

  if (isOpen) {
  document.body.classList.add("isOpen");
} else {
  document.body.classList.remove("isOpen");
}
  

  return (
    <div className="sidebar d-flex">
      {/* Sidebar */}
      <div
        style={{
          width: isOpen ? "250px" : "60px",
          height: "100vh",
          transition: "width 0.3s ease",
        }}
        className="bg-dark text-white d-flex flex-column p-2"
      >
        {/* Toggle Button */}
        

        {/* Sidebar Menu */}
        <div className="flex-grow-1">
          <div className="d-flex align-items-center mb-3">
            <FaHome size={20} />
            {isOpen && <span className="ms-2">Dashboard</span>}
          </div>
          <div className="d-flex align-items-center mb-3">
            <FaCog size={20} />
            {isOpen && <span className="ms-2">Settings</span>}
          </div>
          <div className="d-flex align-items-center mb-3">
            <FaUser size={20} />
            {isOpen && <span className="ms-2">Profile</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
