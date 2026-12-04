import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import AuthContext from "../../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useContext(AuthContext);
  //   let location = useLocation();
  if (!user) {
    return <Navigate to="/" />;
  }
  if (role !== user.role) {
    return <Navigate to="/" />;
  }

  return children;
};
export default ProtectedRoute;
