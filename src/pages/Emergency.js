import React from "react";
import "./Emergency.css";

const Emergency = () => {
  const emergencies = [
    { id: 1, patient: "John Doe", type: "Heart Attack", priority: "High" },
    { id: 2, patient: "Jane Smith", type: "Asthma Attack", priority: "Medium" },
    { id: 3, patient: "Michael Brown", type: "Severe Migraine", priority: "Low" },
    { id: 4, patient: "Emily Davis", type: "Diabetic Emergency", priority: "High" },
  ];

  return (
    <div className="emergency-page">
      <h1>Emergency Requests</h1>
      <p>Monitor and respond to patient emergencies</p>

      <div className="emergency-grid">
        {emergencies.map((emergency) => (
          <div key={emergency.id} className="emergency-card">
            <div className="emergency-info">
              <h3>{emergency.patient}</h3>
              <p>{emergency.type}</p>
            </div>
            <span className={`priority ${emergency.priority.toLowerCase()}`}>
              {emergency.priority}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Emergency;