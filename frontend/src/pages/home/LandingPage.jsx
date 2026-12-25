import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../../assets/css/home/LandingPage.css";
import logo from "../../assets/logo/logo.svg";
import { Modal } from "react-bootstrap";
import { useAuth } from "../../pages/context/AuthContext";


// Requires Bootstrap 5 CSS and Bootstrap Icons, e.g. in index.html:
// <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

const services = [
  {
    icon: "bi-buildings",
    title: "Properties and units",
    text: "Add every property and unit, see which are occupied and which are vacant.",
  },
  {
    icon: "bi-people",
    title: "Tenant records",
    text: "Keep tenant details, lease dates and balances in one place.",
  },
  {
    icon: "bi-receipt",
    title: "Automatic invoicing",
    text: "Create rent invoices per unit or in bulk, and track what is paid and overdue.",
  },
  {
    icon: "bi-phone",
    title: "M-Pesa and bank payments",
    text: "Tenants pay from their own account. Payments are matched to invoices instantly.",
  },
  {
    icon: "bi-bell",
    title: "Reminders",
    text: "Send SMS or email reminders before rent is due and when it is late.",
  },
  {
    icon: "bi-bar-chart-line",
    title: "Reports",
    text: "Collection summaries, arrears and statements you can export.",
  },
];

const steps = [
  {
    title: "Set up your portfolio",
    text: "Add your properties, units and tenants with their phone numbers.",
  },
  {
    title: "Tenants register",
    text: "A tenant signs up with their phone number and is linked to the record you created.",
  },
  {
    title: "Invoice and collect",
    text: "Issue invoices. Tenants pay by M-Pesa or bank, and you see the payment straight away.",
  },
];

const LandingPage = () => {
  const { user, logout } = useAuth();

  // state for showing the "get started" modal
  const [showModal, setShowModal] = useState(false);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const navigate = useNavigate();

  const handleNavigateToRegister = (role) => {
    navigate(`/register?role=${role}`);
  }

  const handleNavigateToDashboard = () => {
  
      let role = user.role;
      if (role ==="property_manager" ) {
        role = "property-manager";
      }
      navigate(`/${role}/dashboard`);
    
  };

  return (
    <div className="mc-landing">
      {/* Header */}
      <header className="mc-header sticky-top">
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <a className="navbar-brand mc-brand d-flex align-items-center" href="#top">
              <img src={logo} alt="MaliCrest" height={33} width={33} className="me-2" />
              MaliCrest
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mcNav"
              aria-controls="mcNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="mcNav">
              <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
                <li className="nav-item">
                  <a className="nav-link" href="#services">Services</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#about">About</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#contact">Contact</a>
                </li>
                {user ? (
                  <>
                    <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                      <button className="btn btn-primary" onClick={handleNavigateToDashboard}>
                        Dashboard
                      </button>
                    </li>
                    <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                      <button className="btn btn-outline-danger" onClick={logout}>
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/login">
                        Login
                      </Link>
                    </li>

                    <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                      <button
                        className="btn btn-primary"
                        onClick={() => setShowModal(true)}
                      >
                        Get started
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mc-hero" id="top">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <h1>Collect rent without the chasing</h1>
              <p className="lead mt-3">
                MaliCrest helps property managers in Kenya manage properties,
                units and tenants, issue invoices, and get paid through M-Pesa
                and bank transfer.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-4">
                <button
                  className="btn btn-warning btn-lg"
                  onClick={() => setShowModal(true)}
                >
                  Get started
                </button>
                <a href="#services" className="btn btn-outline-light btn-lg">
                  See what it does
                </a>
              </div>
              <div className="mc-pay-badges">
                <span className="mc-pay-badge"><i className="bi bi-phone"></i>M-Pesa</span>
                <span className="mc-pay-badge"><i className="bi bi-bank"></i>Bank payments</span>
                <span className="mc-pay-badge"><i className="bi bi-shield-check"></i>Secure records</span>
              </div>
              <div className="mc-stats">
                <div><strong>Instant</strong><span>payment matching</span></div>
                <div><strong>24/7</strong><span>tenant self-service</span></div>
                <div><strong>1 place</strong><span>for all your units</span></div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="mc-hero-card" aria-hidden="true">
                <div className="fw-semibold mb-1">November rent</div>
                <div className="mc-row">
                  <span>Unit A4, Kilimani Court</span>
                  <span className="badge text-bg-success">Paid</span>
                </div>
                <div className="mc-row">
                  <span>Unit B2, Kilimani Court</span>
                  <span className="badge text-bg-warning">Pending</span>
                </div>
                <div className="mc-row">
                  <span>Unit C1, Westlands Place</span>
                  <span className="badge text-bg-success">Paid</span>
                </div>
                <div className="mc-row">
                  <span>Unit D3, Westlands Place</span>
                  <span className="badge text-bg-danger">Overdue</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mc-section" id="services">
        <div className="container">
          <h2 className="mc-section-title">Everything you need to run your rentals</h2>
          <p className="mc-section-sub mb-4">
            From adding a unit to reconciling a payment, each step happens in one system.
          </p>
          <div className="row g-4">
            {services.map((s) => (
              <div className="col-md-6 col-lg-4" key={s.title}>
                <div className="mc-service">
                  <span className="mc-service-icon"><i className={`bi ${s.icon}`}></i></span>
                  <h3 className="h5">{s.title}</h3>
                  <p className="text-secondary mb-0">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mc-section mc-steps">
        <div className="container">
          <h2 className="mc-section-title mb-4">How it works</h2>
          <div className="row g-4">
            {steps.map((st, i) => (
              <div className="col-md-4" key={st.title}>
                <span className="mc-step-num">{i + 1}</span>
                <h3 className="h5">{st.title}</h3>
                <p className="text-secondary mb-0">{st.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mc-section" id="about">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h2 className="mc-section-title">Built for Kenyan landlords and tenants</h2>
              <p className="text-secondary">
                MaliCrest replaces notebooks, spreadsheets and phone calls with
                one system. Managers see who has paid. Tenants see what they
                owe and pay in a few taps.
              </p>
            </div>
            <div className="col-lg-6">
              <ul className="list-unstyled mc-about-list mb-0">
                <li><i className="bi bi-check-circle-fill"></i>Tenants are linked to your records by phone number</li>
                <li><i className="bi bi-check-circle-fill"></i>Payment history and receipts for every tenant</li>
                <li><i className="bi bi-check-circle-fill"></i>Clear view of arrears across all properties</li>
                <li><i className="bi bi-check-circle-fill"></i>Works on phone, tablet and computer</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-5">
        <div className="mc-cta text-center">
          <h2 className="h3">Ready to simplify rent collection?</h2>
          <p className="mb-4 opacity-75">Create your account and add your first property today.</p>
          <button onClick={() => setShowModal(true)} className="btn btn-warning btn-lg">Get started</button>
        </div>
      </section>

      {/* Contact */}
      <section className="mc-section pt-0 mc-contact" id="contact">
        <div className="container">
          <h2 className="mc-section-title mb-3">Contact us</h2>
          <div className="row g-3">
            <div className="col-md-4"><i className="bi bi-envelope me-2"></i><a href="mailto:hello@malicrest.co.ke">hello@malicrest.co.ke</a></div>
            <div className="col-md-4"><i className="bi bi-telephone me-2"></i><a href="tel:+254700000000">+254 700 000 000</a></div>
            <div className="col-md-4"><i className="bi bi-geo-alt me-2"></i>Nairobi, Kenya</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mc-footer">
        <div className="container d-flex flex-wrap justify-content-between gap-2">
          <span>&copy; {new Date().getFullYear()} MaliCrest. All rights reserved.</span>
          <span>Property management for Kenya</span>
        </div>
      </footer>

      {/* get started */}

      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton className="border-0 pb-0 mc-modal-header">
          <Modal.Title as="h2" className="h5 text-center">How will you use MaliCrest?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-grid gap-3">
            <Link
              to="/register?role=property_manager"
              className="mc-role-option"
              onClick={() => handleNavigateToRegister("property_manager")}
            >
              <span className="mc-role-icon">
                <i className="bi bi-building"></i>
              </span>
              <span className="flex-grow-1">
                <strong className="d-block">I am a property manager</strong>
                <small className="text-secondary">
                  Add properties, units and tenants, issue invoices and collect rent.
                </small>
              </span>
              <i className="bi bi-chevron-right text-secondary"></i>
            </Link>
            <Link
              to="/register?role=tenant"
              className="mc-role-option"
              onClick={() => handleNavigateToRegister("tenant")}
            >
              <span className="mc-role-icon">
                <i className="bi bi-person"></i>
              </span>
              <span className="flex-grow-1">
                <strong className="d-block">I am a tenant</strong>
                <small className="text-secondary">
                  View your invoices and pay rent by M-Pesa or bank.
                </small>
              </span>
              <i className="bi bi-chevron-right text-secondary"></i>
            </Link>
          </div>
          <p className="text-center text-secondary small mt-3 mb-0">
            Already have an account? <Link to="/login" onClick={handleCloseModal}>Login</Link>
          </p>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default LandingPage;