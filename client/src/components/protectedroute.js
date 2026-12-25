import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAuthenticated } from "./auth";

function ProtectedRoute() {
    const location = useLocation();
    return isAuthenticated()
        ? <Outlet />
        : <Navigate to="/admin-login" replace state={{ from: location }} />;
}

export default ProtectedRoute;
