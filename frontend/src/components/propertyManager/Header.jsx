import { Link } from "react-router-dom";
import logo from "../../assets/logo/logo.svg";
import { useAuth } from "../../pages/context/AuthContext";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Header() {
  const { user, logout } = useAuth();
  const [logOutLoading, setLogOutLoading] = useState(false);

  const handleLogout = async () => {
    setLogOutLoading(true)
    try {
      const response = await logout();
      toast.success("Logout successful!");
      navigate("/");
    }
    catch (error) {
      if (!error.response) {
        toast.error("Unable to connect. Check your connection and try again.");
      }
       else if (error.response.status === 404) {
        toast.error("Resource not found.");

      } 
      else if (error.response.status === 422) {
        toast.error("Please check the information you entered.");

      } else if (error.response.status >= 500) {
        toast.error("Something went wrong on our server.");

      } else {
        toast.error("Logout failed. Please try again.");

      }
    }
    finally {
      setLogOutLoading(false)
    }
  }
  return (
    <header className="app-header navbar navbar-dark sticky-top px-3 border-b">
      <Link to="/" className="navbar-brand fw-semibold mb-0">
        <img src={logo} alt="MaliCrest" height={33} width={33} className="me-2" />
        MaliCrest
      </Link>
      <div className="d-flex align-items-center gap-3">
        <span className="text-primary-50 small d-none d-sm-inline">{user.first_name}</span>
        <button type="button" onClick={handleLogout} className="btn btn-sm btn-outline-danger">
          {logOutLoading ? 'Loging out...' : 'Logout'}
        </button>
      </div>
    </header>
  );
}