import React from "react";

const AppointmentCard = ({ appointment }) => {
  return (
    <div style={cardStyle}>
      <h3>{appointment.patient}</h3>
      <p>Date: {appointment.date}</p>
      <p>Status: {appointment.status}</p>
    </div>
  );
};

const cardStyle = {
  border: "1px solid #ccc",
  padding: "15px",
  margin: "10px 0",
  borderRadius: "8px"
};

export default AppointmentCard;