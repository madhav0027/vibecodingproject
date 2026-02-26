import React, { useState } from "react";
import PatientCard from "../components/PatientCard";
import "./Patients.css";

const Patients = () => {
  // ✅ Temporary in-memory patient storage
  const [patients, setPatients] = useState([
    { id: 1, name: "John Doe", age: 45, condition: "Diabetes" },
    { id: 2, name: "Jane Smith", age: 30, condition: "Hypertension" },
  ]);

  const [search, setSearch] = useState("");
  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    condition: "",
  });

  // ✅ Add Patient Function
  const handleAddPatient = () => {
    if (!newPatient.name || !newPatient.age || !newPatient.condition) {
      alert("Please fill all fields");
      return;
    }

    const patientToAdd = {
      id: Date.now(), // unique id
      ...newPatient,
    };

    setPatients([...patients, patientToAdd]);

    // Reset form
    setNewPatient({ name: "", age: "", condition: "" });
  };

  // ✅ Search filter
  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
<div className="patient-form-card">
  <h2 className="form-title">Add New Patient</h2>

  <div className="form-grid">
    <div className="form-group">
      <label>Full Name <span>*</span></label>
      <input
        type="text"
        placeholder="Enter patient name"
        value={newPatient.name}
        onChange={(e) =>
          setNewPatient({ ...newPatient, name: e.target.value })
        }
      />
    </div>

    <div className="form-group">
      <label>Age <span>*</span></label>
      <input
        type="number"
        placeholder="Enter age"
        value={newPatient.age}
        onChange={(e) =>
          setNewPatient({ ...newPatient, age: e.target.value })
        }
      />
    </div>

    <div className="form-group">
      <label>Medical Condition <span>*</span></label>
      <input
        type="text"
        placeholder="Enter condition"
        value={newPatient.condition}
        onChange={(e) =>
          setNewPatient({ ...newPatient, condition: e.target.value })
        }
      />
    </div>
  </div>

  <div className="form-actions">
    <button className="primary-btn" onClick={handleAddPatient}>
      Add Patient
    </button>
  </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "20px" }}
      />

      {/* Display Patients */}
      <div className="patients-grid">
        {filteredPatients.map((patient) => (
          <PatientCard key={patient.id} patient={patient} />
        ))}
      </div>
    </div>
  );
};

export default Patients;