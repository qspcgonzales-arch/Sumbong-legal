import { useNavigate } from "react-router-dom"; 
import logo from "../assets/s_logo.png"; 
import bgImage from "../assets/access-bg.png"; 

function Access() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* logo */}
      <img
        src={logo}
        alt="SUMBONG Logo"
        style={{
          width: "450px",
          marginBottom: "60px",
        }}
      />

      {/* card sa access */}
      <div
        style={{
          backgroundColor: "#A4D8F0", 
          border: "1px solid #1E6091",
          borderRadius: "25px",
          padding: "40px 60px",
          textAlign: "center",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          maxWidth: "400px",
        }}
      >
        <h3 style={{ color: "#2C3E50", marginBottom: "10px" }}>
          Welcome to SUMBONG!
        </h3>
        <p style={{ fontSize: "14px", color: "#444", marginBottom: "25px" }}>
          Please select your department to continue.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <button
            onClick={() => navigate("/signup?dept=guidance")}
            style={{
              backgroundColor: "white",
              color: "#1E6091",
              border: "1px solid gray",
              borderRadius: "20px",
              padding: "10px 0",
              fontSize: "15px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >

            Guidance Counselor
          </button>

          <button
            onClick={() => navigate("/login?dept=legal")}
            style={{
              backgroundColor: "white",
              color: "#1E6091",
              border: "1px solid gray",
              borderRadius: "20px",
              padding: "10px 0",
              fontSize: "15px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Legal Counselor
          </button>

          <button
            onClick={() => navigate("/login?dept=it")}
            style={{
              backgroundColor: "white",
              color: "#1E6091",
              border: "1px solid gray",
              borderRadius: "20px",
              padding: "10px 0",
              fontSize: "15px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            IT Department
          </button>
        </div>
      </div>
    </div>
  );
}

export default Access;
