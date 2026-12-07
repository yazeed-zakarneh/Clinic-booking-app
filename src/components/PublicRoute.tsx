
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PublicRoute() {
  const { isAuthenticated, role } = useAuth();

  if (isAuthenticated) {
    return (
      <Navigate
        to={role === "DOCTOR" ? "/doctor/appointments" : "/doctors"}
        replace
      />
    );
  }

  return <Outlet />;
}

export default PublicRoute;
