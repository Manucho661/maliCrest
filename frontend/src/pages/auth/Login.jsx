import { useState } from "react";
import { GoogleLogin } from '@react-oauth/google';
import { useGoogleLogin } from '@react-oauth/google';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../pages/context/AuthContext";
import "../../assets/css/auth/Login.css";
import toast from "react-hot-toast";
import api from "../../lib/api";

export default function Login() {
  const navigate = useNavigate();
  const { login, googleLogin } = useAuth();
  // State for form inputs
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState(null);
  const [showSignupOptions, setShowSignupOptions] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleNavigateToRegister = (role) => {
    navigate(`/register?role=${role}`);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setLoginError(null);

    try {
      const response = await login(formData);

      toast.success("Login successful!");

      // Redirect based on the authenticated user's role
      const role = response.user?.role;
      console.log(role)

      if (role === "admin") {
        navigate("/admin");
      } else if (role === "tenant") {
        navigate("/tenant");
      } else if (role === "property_manager") {
        navigate("/property-manager/dashboard");
      } else {
        // navigate("/");
      }

    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Login failed. Please try again.";

      toast.error(message);
      setLoginError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);

      const response = await googleLogin(credentialResponse);

      toast.success("Login successful!");

      // Redirect based on the authenticated user's role
      const role = response.user?.role;
      console.log(role)

      if (role === "admin") {
        navigate("/admin");
      } else if (role === "tenant") {
        navigate("/tenant");
      } else if (role === "property_manager") {
        navigate("/property-manager");
      } else {
        // navigate("/");
      }

    } catch (error) {
      if (!error.response) {
        toast.error("Unable to connect. Check your connection and try again.");
      } else if (error.response.status === 401) {
        toast.error("No MaliCrest account exists with this Google email. Please register first.");
        setLoginError("No MaliCrest account exists with this Google email. Please register first.");
      } else if (error.response.status >= 500) {
        toast.error("Something went wrong on our server.");
        setLoginError("Something went wrong on our server.");
      } else {
        toast.error("Login failed. Please try again.");
        setLoginError("Login failed. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };


  return (

    <div>
      {/* Left: form */}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            id="email"
            type="email"
            className="form-control"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleInputChange}
            name="email"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>

          <div className="input-group">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
              name="password"
              required
            />

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
            </button>

          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-4">
          <div className="form-check">
            <input className="form-check-input" type="checkbox" id="remember" />
            <label className="form-check-label small" htmlFor="remember">
              Remember me
            </label>
          </div>
          <Link to="/reset-password" className="small link-primary">
            Forgot password?
          </Link>
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>

        {loginError && (
          <p className="alert alert-danger py-2 px-3 mt-2 small rounded-3 mb-3" role="alert">
            {loginError}
          </p>
        )}

      </form>

      <div className="divider my-4"><span>or</span></div>
      <div className={loading ? 'google-disabled' : ''}>
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => {
            console.log('Google Login Failed');
          }}
        />
      </div>

      <div className="text-center small mt-4 mb-0">
        Don't have an account?{" "}
        <div className="d-inline-block position-relative">
          <button
            type="button"
            className="btn btn-link link-primary fw-semibold p-0"
            onClick={() => setShowSignupOptions(!showSignupOptions)}
            aria-expanded={showSignupOptions}
          >
            Sign up
          </button>

          {showSignupOptions && (
            <div
              className="position-absolute bg-white border rounded shadow-sm py-2 mt-1"
              style={{ top: "100%", right: 0, minWidth: "180px", zIndex: 1000 }}
            >
              <Link
                
                className="dropdown-item"
                onClick={() => handleNavigateToRegister("property_manager")}
              >
                Property Manager
              </Link>

              <Link
              
                className="dropdown-item"
                onClick={() => handleNavigateToRegister("tenant")}
              >
                Tenant
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>

  );
}