import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>HealthSys</h2>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/patients" className={({ isActive }) => isActive ? "active-link" : ""}>
            Patients
          </NavLink>
        </li>
        <li>
          <NavLink to="/appointments" className={({ isActive }) => isActive ? "active-link" : ""}>
            Appointments
          </NavLink>
        </li>
        <li>
          <NavLink to="/emergency" className={({ isActive }) => isActive ? "active-link" : ""}>
            Emergency
          </NavLink>
        </li>
        <li>
          <NavLink to="/pharmacy" className={({ isActive }) => isActive ? "active-link" : ""}>
            Pharmacy
          </NavLink>
        </li>
        <li>
          <NavLink to="/vitals" className={({ isActive }) => isActive ? "active-link" : ""}>
            Vitals
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;