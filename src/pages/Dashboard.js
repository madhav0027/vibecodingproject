import React from "react";
import "./Dashboard.css";

const Dashboard = ({ user }) => {
  const stats = [
    { title: "Total Patients", value: 120, color: "#4CAF50" },
    { title: "Appointments Today", value: 25, color: "#2196F3" },
    { title: "Emergency Requests", value: 3, color: "#f44336" },
    { title: "Active Prescriptions", value: 58, color: "#FF9800" },
  ];

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Welcome, {user?.name} 👋</h1>
      <p className="dashboard-subtitle">
        Overview of hospital management system
      </p>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div
            key={index}
            className="stat-card"
            style={{ borderLeft: `6px solid ${item.color}` }}
          >
            <h3>{item.title}</h3>
            <h2 style={{ color: item.color }}>{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="recent-section">
        <h2>Recent Activity</h2>
        <ul>
          <li>✔ John Doe appointment confirmed</li>
          <li>✔ Emergency prescription approved</li>
          <li>✔ New patient registered</li>
          <li>✔ Pharmacy stock updated</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;