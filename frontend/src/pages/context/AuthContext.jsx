
import { createContext, useContext, useEffect, useState } from "react";
import api from "../../lib/api";

// Create authentication context
const AuthContext = createContext(null);

// Authentication provider
export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether the user is authenticated
    const fetchUser = async () => {
        try {
            const token = localStorage.getItem("auth_token");

            if (!token) {
                setUser(null);
                return;
            }

            const response = await api.get("/user");

            setUser(response.data);
        } catch (error) {
            localStorage.removeItem("auth_token");
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    // Login user
    const login = async (credentials) => {
        const response = await api.post("/login", credentials);

        localStorage.setItem("auth_token", response.data.token);

        await fetchUser();

        return response.data;
    };

    const googleLogin = async (credentialResponse) => {


        const response = await api.post('/google-login', {
            credential: credentialResponse.credential,
        });
        localStorage.setItem("auth_token", response.data.token);

        await fetchUser();

        return response.data;
    };

    // Register user
    const register = async (userData) => {
        const response = await api.post("/register", userData);

        return response.data;
    };

    // Logout user
    const logout = async () => {

        await api.post("/logout");

        localStorage.removeItem("auth_token");
        setUser(null);

    };

    // Restore authentication when application loads
    useEffect(() => {
        fetchUser();
    }, []);

    // Check authentication status
    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated,
                login,
                googleLogin,
                register,
                logout,
                fetchUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom authentication hook
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
};
