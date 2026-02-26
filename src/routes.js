import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";
import Emergency from "./pages/Emergency";
import Pharmacy from "./pages/Pharmacy";
import Vitals from "./pages/Vitals";

const AppRoutes = ({ user, setUser }) => (
  <Routes>
    <Route path="/login" element={<Login setUser={setUser} />} />
    
    {user ? (
      <>
        <Route path="/" element={<Dashboard user={user} />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/pharmacy" element={<Pharmacy />} />
        <Route path="/vitals" element={<Vitals />} />
      </>
    ) : (
      <Route path="*" element={<Navigate to="/login" replace />} />
    )}
  </Routes>
);

export default AppRoutes;