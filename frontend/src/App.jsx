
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
import PropertyManagers from "./pages/admin/users/PropertyManagers";

// Dashboards
import Dashboard from "./pages/admin/Dashboard";
import TenantDashboard from "./pages/tenant/Dashboard";

// property managers
import PropertyManagerDashboard from "./pages/propertyManager/Dashboard";
import PropertyManagerLayout from "./pages/propertyManager/PropertyManagerLayout";

// common
import Properties from "./pages/common/properties/Properties";
import CreateProperty from "./pages/common/properties/createProperty";
import Units from "./pages/common/units/Units";
import AddUnit from "./pages/common/units/AddUnit";
import Tenants from "./pages/common/tenants/Tenants";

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
                    <Route path="/users/property-managers" element={<PropertyManagers />} />
                    <Route path="/admin/properties" element={<Properties />} />
                </Route>
            </Route>

            {/* Property Manager Routes */}
            <Route element={<ProtectedRoute allowedRoles={["property_manager"]} />}>
                <Route element={<PropertyManagerLayout />}>
                    <Route path="/property-manager/dashboard" element={<PropertyManagerDashboard />} />
                    <Route path="/property-manager/properties" element={<Properties />} />
                    <Route path="/property-manager/units" element={<Units />} />
                    <Route
                        path="/property-manager/properties/:propertyId/add-unit"
                        element={<AddUnit />}
                    />
                    <Route path="/properties/create" element={<CreateProperty />} />
                    <Route path="/property-manager/tenants" element={<Tenants />} />
                </Route>
            </Route>

            {/* Tenant Routes */}
            <Route element={<ProtectedRoute allowedRoles={["tenant"]} />}>
                <Route path="/tenant" element={<TenantDashboard />} />
            </Route>

            {/* Unknown Routes */}
            <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    );
}

export default App;
