
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLoading from "../../components/common/AuthLoading";
import "../../assets/css/ProtectedRoute.css";

const ProtectedRoute = ({ allowedRoles }) => {

    const { user, isAuthenticated, loading } = useAuth();

    // Wait until authentication check is complete
     if (loading) {

    return (
        <div className="protected-route d-flex flex-column justify-content-center">
            <div className="d-flex flex-column justify-content-center align-items-center">
                <AuthLoading message="Checking authentication..." />
            </div>

            <div className="login-caption text-white p-5">
                <h3 className="fw-bold">Manage smarter. Grow faster.</h3>
                <p className="mb-0">Everything for your properties, tenants and rent in one place.</p>
            </div>
        </div>
    );
    }

    // Redirect unauthenticated users to login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Check whether the user has permission to access this route
    if (
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
