import React from "react";
import "./Vitals.css";

const Vitals = () => {
  const vitals = [
    { id: 1, patient: "John Doe", heartRate: 78, bp: "120/80", temp: 98.6, status: "Normal" },
    { id: 2, patient: "Jane Smith", heartRate: 110, bp: "145/90", temp: 101.2, status: "Warning" },
    { id: 3, patient: "Michael Brown", heartRate: 130, bp: "160/100", temp: 102.5, status: "Critical" },
    { id: 4, patient: "Emily Davis", heartRate: 85, bp: "125/82", temp: 99.1, status: "Normal" },
  ];

  return (
    <div className="vitals-page">
      <h1>Patient Vitals</h1>
      <p>Quick overview of patient vital signs</p>

      <div className="vitals-grid">
        {vitals.map((vital) => (
          <div key={vital.id} className="vital-card">
            <h3>{vital.patient}</h3>
            <p>❤️ Heart Rate: {vital.heartRate} bpm</p>
            <p>🩸 Blood Pressure: {vital.bp}</p>
            <p>🌡 Temperature: {vital.temp} °F</p>
            <span className={`vital-status ${vital.status.toLowerCase()}`}>
              {vital.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vitals;