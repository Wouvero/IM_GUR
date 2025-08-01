import useAuth from "@hooks/useAuth.ts";
import { Navigate, Outlet, useLocation } from "react-router";

const RequireAuth = () => {
    const { auth, loading } = useAuth();
    const location = useLocation();

    if (loading) return null; // or <LoadingScreen />

    return auth?.user ? (
        <Outlet />
    ) : (
        <Navigate to="/login" state={{ from: location }} replace />
    );
};

export default RequireAuth;
