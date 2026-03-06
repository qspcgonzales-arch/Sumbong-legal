import React from "react";

// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase"; // your firebase.js config

import { useNavigate } from "react-router-dom";
import SumbongLogo from "../assets/s_logo.png";
import bgImage from "../assets/access-bg.png";

function Login() {
  const navigate = useNavigate();

  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //
  //   try {
  //     await signInWithEmailAndPassword(auth, email, password);
  //     console.log("Login successful!");
  //     navigate("/dashboard"); // Redirect to admin dashboard
  //   } catch (error) {
  //     console.error("Login error:", error.message);
  //     alert("Invalid email or password");
  //   }
  // };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* logo */}
      <img
        src={SumbongLogo}
        alt="Sumbong Logo"
        style={{
          width: "350px",
          marginBottom: "20px",
        }}
      />

      {/* login card */}
      <div
        style={{
          backgroundColor: "#A4D8F0",
          padding: "30px 40px",
          borderRadius: "20px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "500px",
        }}
      >
        <h3 style={{ color: "#1E6091", fontWeight: "bold", marginBottom: "5px" }}>
          Welcome Back, Legal Counselor!
        </h3>
        <p style={{ fontSize: "14px", color: "#333", marginBottom: "20px" }}>
          DepEd Antipolo City - Legal Office
        </p>

        {/* form inputs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
          <input type="email" placeholder="Enter Email" style={inputStyle} />
          <input type="password" placeholder="Enter Password" style={inputStyle} />
        </div>

        {/* login button */}
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            backgroundColor: "#1E6091",
            color: "white",
            border: "none",
            borderRadius: "50px",
            padding: "10px 25px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login
        </button>


        {/* Don't have an account */}
        <p style={{ marginTop: "15px", fontSize: "14px", color: "#1E6091" }}>
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            style={{
              color: "#0C4A6E",
              textDecoration: "underline",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Sign up here
          </span>
        </p>
      </div>
    </div>
  );
}

// 🔹 Shared input field style
const inputStyle = {
  flex: 1,
  color: "black",
  padding: "8px 10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "14px",
  backgroundColor: "#DAF3FF",
};

export default Login;
