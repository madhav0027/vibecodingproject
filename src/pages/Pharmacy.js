import React from "react";
import "./Pharmacy.css";

const Pharmacy = () => {
  const pharmacies = [
    { id: 1, name: "City Pharmacy", status: "In Stock" },
    { id: 2, name: "HealthPlus Pharmacy", status: "Limited Stock" },
    { id: 3, name: "MediCare Pharmacy", status: "Delivery Available" },
    { id: 4, name: "Wellness Pharmacy", status: "Out of Stock" },
  ];

  return (
    <div className="pharmacy-page">
      <h1>Pharmacy Options</h1>
      <p>Manage and view pharmacy stock availability</p>

      <div className="pharmacy-grid">
        {pharmacies.map((pharmacy) => (
          <div key={pharmacy.id} className="pharmacy-card">
            <h3>{pharmacy.name}</h3>
            <span className={`status ${pharmacy.status.replace(/\s+/g, "-").toLowerCase()}`}>
              {pharmacy.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pharmacy;