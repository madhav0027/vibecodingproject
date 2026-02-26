import React from "react";

const VitalCard = ({ vitals }) => {
  return (
    <div style={cardStyle}>
      <p>Heart Rate: {vitals.heartRate} bpm</p>
      <p>Blood Pressure: {vitals.bloodPressure}</p>
      <p>Glucose Level: {vitals.glucose} mg/dL</p>
    </div>
  );
};

const cardStyle = {
  border: "1px solid #ccc",
  padding: "15px",
  borderRadius: "8px"
};

export default VitalCard;