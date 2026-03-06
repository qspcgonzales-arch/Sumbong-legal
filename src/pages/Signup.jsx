import React from "react";

// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase"; // make sure you have your firebase.js config

import { useNavigate } from "react-router-dom";
import SumbongLogo from "../assets/s_logo.png";
import bgImage from "../assets/access-bg.png"; 

function Signup() {
  const navigate = useNavigate();

  // const handleSignup = async (e) => {
  //   e.preventDefault();
  //
  //   try {
  //     await createUserWithEmailAndPassword(auth, email, password);
  //     console.log("User registered successfully!");
  //     navigate("/login"); // Redirect to login page
  //   } catch (error) {
  //     console.error("Signup error:", error.message);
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

      {/* reg card */}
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
          Legal Counselor Registration
        </h3>
        <p style={{ fontSize: "14px", color: "#333", marginBottom: "20px" }}>
          DepEd Antipolo City - Legal Office Account Setup
        </p>

        {/* form inputs */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <input type="text" placeholder="Enter First Name" style={inputStyle} />
          <input type="text" placeholder="Enter Last Name" style={inputStyle} />
        </div>
        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <input type="text" placeholder="Enter Middle Name" style={inputStyle} />
          <input type="email" placeholder="Enter Email" style={inputStyle} />
        </div>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input type="password" placeholder="Enter Password" style={inputStyle} />
          <input type="password" placeholder="Confirm Password" style={inputStyle} />
        </div>

        {/* reg button */}
        <button
          onClick={() => navigate("/login")}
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
          Register Account
        </button>

        {/* Already have account */}
        <p style={{ marginTop: "15px", fontSize: "14px", color: "#1E6091" }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{
              color: "#0C4A6E",
              textDecoration: "underline",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}

// 🔹 Input field style (shared)
const inputStyle = {
  flex: 1,
  color: "black",
  padding: "8px 10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "14px",
  backgroundColor: "#DAF3FF"
};

export default Signup;
