import React from "react";
import AppointmentCard from "../components/AppointmentCard";

const Appointments = () => {
  const mockAppointments = [
    { id: 1, patient: "John Doe", date: "2026-03-01", status: "Confirmed" },
    { id: 2, patient: "Jane Smith", date: "2026-03-02", status: "Pending" },
  ];

  return (
    <div>
      <h1>Appointments</h1>
      {mockAppointments.map((appt) => (
        <AppointmentCard key={appt.id} appointment={appt} />
      ))}
    </div>
  );
};

export default Appointments;