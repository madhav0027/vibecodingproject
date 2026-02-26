import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

const handleLogout = () => {
  setUser(null);
  localStorage.removeItem("mediSysUser"); // remove from localStorage
  navigate("/login");
};
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>MediSys</h2>
      </div>
      <div className="navbar-right">
        {user && (
          <>
            <span className="user-name">{user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;