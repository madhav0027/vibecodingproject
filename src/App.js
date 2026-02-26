import React, { useState, useEffect } from "react";
import AppRoutes from "./routes";
import Navbar from "./layout/Navbar";
import Sidebar from "./layout/Sidebar";

function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem("mediSysUser");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <div style={{ display: "flex" }}>
      {user && <Sidebar />}
      <div style={{ flex: 1 }}>
        {user && <Navbar user={user} setUser={setUser} />}
        <div style={{ padding: "20px" }}>
          <AppRoutes user={user} setUser={setUser} />
        </div>
      </div>
    </div>
  );
}

export default App;