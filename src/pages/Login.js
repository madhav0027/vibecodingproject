import React, { useEffect } from "react";
import "./Login.css";

const clientId = "350363248657-2gsl2qa7c404ao6v3ob4lpvrrcre7i1b.apps.googleusercontent.com";

const Login = ({ setUser }) => {
  useEffect(() => {
    /* global google */
    if (window.google) {
      google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleResponse,
      });

      google.accounts.id.renderButton(
        document.getElementById("g_id_signin"),
        { theme: "outline", size: "large" }
      );
    }
  }, []);

  const handleGoogleResponse = (response) => {
    const profile = JSON.parse(atob(response.credential.split(".")[1]));

    const userData = {
      name: profile.name,
      email: profile.email,
      picture: profile.picture,
    };

    // Save to localStorage
    localStorage.setItem("mediSysUser", JSON.stringify(userData));

    // Update React state
    setUser(userData);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>MediSys Login</h2>
        <p>Sign in with Google to continue</p>
        <div id="g_id_signin"></div>
      </div>
    </div>
  );
};

export default Login;