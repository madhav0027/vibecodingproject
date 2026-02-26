import React from "react";

const PatientCard = ({ patient }) => {
  return (
    <div style={cardStyle}>
      <h3>{patient.name}</h3>
      <p>Age: {patient.age}</p>
      <p>Condition: {patient.condition}</p>
    </div>
  );
};

const cardStyle = {
  border: "1px solid #ccc",
  padding: "15px",
  margin: "10px 0",
  borderRadius: "8px"
};

export default PatientCard;