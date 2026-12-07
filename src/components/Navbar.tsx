
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { role, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav>
      {role === "PATIENT" && (
        <>
          <Link to="/doctors">Doctors</Link>
          {" | "}
          <Link to="/appointments">My Appointments</Link>
          {" | "}
          <Link to="/profile">My Profile</Link>
        </>
      )}

      {role === "DOCTOR" && (
        <Link to="/doctor/appointments">Doctor Appointments</Link>
      )}

      {" | "}
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}
