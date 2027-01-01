import { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { UserContext } from "../context/UserContext";

// Pages only for logged out users (login and signup)
function GuestRoute() {
  const { user } = useContext(UserContext);
  return user ? <Navigate to="/" replace /> : <Outlet />;
}

export default GuestRoute;
