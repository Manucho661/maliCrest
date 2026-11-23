
import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

// Home
import LandingPage from "./pages/home/LandingPage";

// Authentication
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import LoginLayout from "./pages/auth/LoginLayout";
import ResetPassword from "./pages/auth/ResetPassword";

// admin
import AdminLayout from "./pages/admin/AdminLayout";

// Dashboards
import Dashboard from "./pages/admin/Dashboard";
import TenantDashboard from "./pages/tenant/Dashboard";
import PropertyUserDashboard from "./pages/propertyUser/Dashboard";

// Route protection
import ProtectedRoute from "./pages/routes/ProtectedRoute"

function App() {

    return (
        <Routes>

            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />

            {/* Authentication Routes */}
            <Route element={<LoginLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/reset-password" element={<ResetPassword />} />
            </Route>

            <Route path="/register" element={<Register />} />

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                <Route element={<AdminLayout />}>
                    <Route path="/admin" element={<Dashboard />} />
                </Route>
            </Route>

            {/* Tenant Routes */}
            <Route element={<ProtectedRoute allowedRoles={["tenant"]} />}>
                <Route path="/tenant" element={<TenantDashboard />} />
            </Route>

            {/* Property Manager Routes */}
            <Route element={<ProtectedRoute allowedRoles={["property_manager"]} />}>
                <Route path="/property-user" element={<PropertyUserDashboard />} />
            </Route>

            {/* Unknown Routes */}
            <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    );
}

export default App;
