import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import '../../assets/css/auth/Register.css';
import logo from "../../assets/logo/logo.svg";
import api from "../../lib/api";
import toast from "react-hot-toast";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Kenyan numbers: 07XXXXXXXX, 01XXXXXXXX, 2547XXXXXXXX, 2541XXXXXXXX, +254...
const phoneRe = /^(?:\+?254|0)[17]\d{8}$/;

const Register = () => {
  // get role from query params
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const role = searchParams.get("role");
  // const role = 'admin';

  useEffect(() => {
    if (!role) {
      navigate("/", { replace: true });
    }
  }, [role, navigate]);

  // state variables
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "",
    first_name: "",
    surname: "",
    phone_number: "",
    role: role || "",
    password: "",
    password_confirmation: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const pw = form.password;
  const requirements = [
    { label: "At least 8 characters", met: pw.length >= 8 },
    { label: "At least 1 uppercase letter", met: /[A-Z]/.test(pw) },
    { label: "At least 1 lowercase letter", met: /[a-z]/.test(pw) },
    { label: "At least 1 number", met: /\d/.test(pw) },
    { label: "At least 1 special character", met: /[^A-Za-z0-9]/.test(pw) },
    {
      label: "Passwords match",
      met: pw.length > 0 && pw === form.password_confirmation,
    },
  ];
  const allMet = requirements.every((r) => r.met);

  const validateStep1 = () => {
    const e = {};
    if (!form.email.trim()) e.email = "Enter your email.";
    else if (!emailRe.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.first_name.trim()) e.first_name = "Enter your first name.";
    if (!form.surname.trim()) e.surname = "Enter your surname.";
    if (!form.phone_number.trim()) e.phone_number = "Enter your phone number.";
    else if (!phoneRe.test(form.phone_number.replace(/\s/g, "")))
      e.phone_number = "Enter a valid Kenyan number, e.g. 0712 345 678.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!allMet) return;
    setSubmitting(true);

    // Normalise to 2547XXXXXXXX so it matches the tenant record by phone number
    const digits = form.phone_number.replace(/\s|\+/g, "");
    const phone = digits.startsWith("0") ? "254" + digits.slice(1) : digits;

    try {
      // TODO: point this to your PHP endpoint
      const response = await api.post("/register", form);
      toast.success("Registration; successful!");
      navigate("/login");
    } catch (err) {
      if (!err.response) {
        toast.error("Unable to connect. Check your connection and try again.");

      } else if (err.response.status === 422) {
        toast.error(err.response.data.message || "Please check the information you entered.");
        setSubmitError(err.response.data.message || "Please check the information you entered.");

      } else if (err.response.status === 404) {
        toast.error("The requested resource was not found.");
        setSubmitError("The requested resource was not found.");

      } else if (err.response.status === 500) {
        toast.error("Something went wrong on our server. Please try again.");
        setSubmitError("Something went wrong on our server. Please try again.");

      } else {
        toast.error("Registration failed. Please try again.");
        setSubmitError("Registration failed. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mc-auth">
      <div className="container">
        <div className="mc-auth-card">
          <div className="mb-3 d-flex justify-content-center">
            <img src={logo} alt="MaliCrest" height={60} width={60} />
          </div>
          <h1 className="h4 mt-3 mb-1">Create your account</h1>
          <p className="text-secondary mb-0">
            Step {step} of 2: {step === 1 ? "Your details" : "Set a password"}
          </p>

          <div className="mc-steps-bar" aria-hidden="true">
            <span className="active"></span>
            <span className={step === 2 ? "active" : ""}></span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {step === 1 && (
              <>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  <div className="invalid-feedback">{errors.email}</div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-sm-6">
                    <label htmlFor="first_name" className="form-label">First name</label>
                    <input
                      id="first_name"
                      name="first_name"
                      className={`form-control ${errors.first_name ? "is-invalid" : ""}`}
                      value={form.first_name}
                      onChange={handleChange}
                      autoComplete="given-name"
                    />
                    <div className="invalid-feedback">{errors.first_name}</div>
                  </div>
                  <div className="col-sm-6">
                    <label htmlFor="surname" className="form-label">Surname</label>
                    <input
                      id="surname"
                      name="surname"
                      className={`form-control ${errors.surname ? "is-invalid" : ""}`}
                      value={form.surname}
                      onChange={handleChange}
                      autoComplete="family-name"
                    />
                    <div className="invalid-feedback">{errors.surname}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="phone_number" className="form-label">Phone number</label>
                  <input
                    id="phone_number"
                    name="phone_number"
                    type="tel"
                    placeholder="0712 345 678"
                    className={`form-control ${errors.phone_number ? "is-invalid" : ""}`}
                    value={form.phone_number}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                  <div className="invalid-feedback">{errors.phone_number}</div>
                </div>

                <button type="button" className="btn btn-primary w-100" onClick={handleNext}>
                  Next
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="mb-3">

                  <label htmlFor="password" className="form-label">Password</label>
                  <div className="input-group">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      value={form.password}
                      onChange={handleChange}
                      autoComplete="new-password"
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

                <div className="mb-3">
                  <label htmlFor="password_confirmation" className="form-label">Confirm password</label>
                  <input
                    id="password_confirmation"
                    name="password_confirmation"
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    value={form.password_confirmation}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                </div>

                <ul className="mc-reqs mb-4" aria-live="polite">
                  {requirements.map((r) => (
                    <li key={r.label} className={r.met ? "met" : ""}>
                      <i className={`bi ${r.met ? "bi-check-circle-fill" : "bi-circle"}`}></i>
                      {r.label}
                    </li>
                  ))}
                </ul>

                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary flex-fill"
                    onClick={() => setStep(1)}
                  >
                    Previous
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary flex-fill"
                    disabled={!allMet || submitting}
                  >
                    {submitting ? "Registering..." : "Register"}
                  </button>
                </div>

                {submitError && (
                  <p className="alert alert-danger py-2 px-3 mt-2 small rounded-3 mb-3" role="alert">
                    {submitError}
                  </p>
                )}

              </>
            )}
          </form>

          <p className="text-center text-secondary mt-4 mb-0">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;