import { useState, useEffect } from "react";
import "../../../assets/css/admin/PropertyManagers.css";
import { Modal, Button, Form } from 'react-bootstrap';
import toast from "react-hot-toast";
import api from "../../../lib/api";

export default function PropertyManagers() {
  const [managers, setManagers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, from: 0, to: 0, total: 0 });

  // suspension modal state
  const [suspendTarget, setSuspendTarget] = useState(null);
  const [showSuspend, setShowSuspend] = useState(false);
  const [suspending, setSuspending] = useState(false);
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");


  const suspendReasons = ["Policy violation", "Unremitted funds", "Under investigation", "Other"];

  const openSuspend = (manager) => {
    setSuspendTarget(manager);
    console.log(manager);
    setShowSuspend(true);
  };

  const confirmSuspend = async (e) => {
    e.preventDefault();
    // reason and note are available here to send to your API
    try {
      setSuspending(true);
      console.log("Suspending manager:", suspendTarget, "Reason:", reason, "Note:", note);
      const response = await api.patch(`/admin/users/${suspendTarget}/status`, {
        status: 'suspended',
        reason,
        note
      });
      toast.success("Property manager suspended successfully.");
      setManagers((prevManagers) =>
        prevManagers.map((m) =>
          m.user.id === suspendTarget ? { ...m, user: { ...m.user, status: "suspended" } } : m
        )
      );
      setShowSuspend(false);
    } catch (error) {
      if (!error.response) {
        toast.error("Unable to connect. Check your connection and try again.");
      } else if (error.response.status === 400) {
        toast.error("Invalid request. Please check the details and try again.");
      } else if (error.response.status === 404) {
        toast.error("Property manager not found.");
      } else if (error.response.status === 500) {
        toast.error("Server error. Please try again later.");
      } else {
        toast.error("An unexpected error occurred. Please try again.");
      }
    }
    setSuspending(false);
    setShowSuspend(false);
  };



  // activation modal state
  const [activateTarget, setActivateTarget] = useState(null);
  const [showActivate, setShowActivate] = useState(false);

  const openActivate = (manager) => {
    setActivateTarget(manager);
    setShowActivate(true);
  }

  const confirmActivate = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/admin/users/${activateTarget}/status`, {
        status: 'active'
      });
      toast.success("Property manager activated successfully.");
      setManagers((prevManagers) =>
        prevManagers.map((m) =>
          m.user.id === activateTarget ? { ...m, user: { ...m.user, status: "active" } } : m
        )
      );
    } catch (error) {
      if (!error.response) {
        toast.error("Unable to connect. Check your connection and try again.");
      } else if (error.response.status === 400) {
        toast.error("Invalid request. Please check the details and try again.");
      } else if (error.response.status === 404) {
        toast.error("Property manager not found.");
      } else if (error.response.status === 500) {
        toast.error("Server error. Please try again later.");
      } else {
        toast.error("An unexpected error occurred. Please try again.");
      }
    }

    setShowActivate(false);
  }

  // use effect
  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const response = await api.get('/admin/property-managers', { params: { page } });
        const { data, ...pagination } = response.data.data;

        setManagers(data);
        setMeta(pagination);
      } catch (error) {
        console.error('Failed to fetch managers:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchManagers();
  }, [page]);

  if (loading) {
    return <p>Loading properties...</p>;
  }

  const stats = [
    { label: "Total managers", tone: "primary", value: managers.length },
    { label: "Active", tone: "success", value: managers.filter((m) => m.user.status === "active").length },
    { label: "Inactive / suspended", tone: "warning", value: managers.filter((m) => m.status !== "active").length },
    { label: "Properties managed", tone: "info", value: managers.reduce((sum, m) => sum + m.properties, 0) },
  ];


  return (
    <div className="pm-page">
      {/* Page header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 className="h4 fw-semibold mb-1">Property managers</h1>
          <p className="text-secondary mb-0">Manage the people who run your properties.</p>
        </div>
        {/* TODO: open an add-manager form or modal */}
        <Link to="/admin/property-managers/add" className="btn btn-primary">
          Add property manager
        </Link>
      </div>

      {/* Summary */}
      <div className="row g-3 mb-4">
        {stats.map((s) => (
          <div className="col-6 col-lg-3" key={s.label}>
            <div className={`stat-card stat-${s.tone} h-100 p-3`}>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="pm-card">
        <div className="pm-toolbar">
          <div className="row g-2">
            <div className="col-12 col-md-6 col-lg-4">
              <input
                type="search"
                className="form-control"
                placeholder="Search name, email or phone"
                aria-label="Search property managers"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="col-6 col-md-3 col-lg-2">
              <select
                className="form-select"
                aria-label="Filter by status"

              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle mb-0 pm-table">
            <thead>
              <tr>
                <th>Manager</th>
                <th className="d-none d-md-table-cell">Phone</th>
                <th className="text-center">Properties</th>

                <th>Status</th>
                <th className="d-none d-lg-table-cell">Joined</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {managers.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-secondary py-5">
                    No property managers match your search.
                  </td>
                </tr>
              )}
              {managers.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      {/* <span className="avatar" aria-hidden="true">
                        {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </span> */}
                      <div>
                        <div className="fw-semibold">{m.user.first_name}</div>
                        <div className="text-secondary small">{m.user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="d-none d-md-table-cell text-nowrap">{m.user.phone_number}</td>
                  <td className="text-center">{m.properties_count}</td>

                  <td>
                    <span className={`status-badge status-${m.user.status}`}>{m.user.status}</span>
                  </td>
                  <td className="d-none d-lg-table-cell text-nowrap">
                    {new Date(m.user.updated_at).toLocaleDateString("en-KE", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="text-end text-nowrap">
                    {/* TODO: link View and Edit to their pages */}
                    <button type="button" className="action-link">View</button>
                    <button type="button" className="action-link neutral" onClick={() => (m.user.status === "active" ? openSuspend(m.user_id) : openActivate(m.user_id))}>
                      {m.user.status === "active" ? "Suspend" : "Activate"}
                    </button>
                    {/* <button type="button" className="action-link danger" onClick={() => remove(m)}>
                      Delete
                    </button> */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pm-footer d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span className="text-secondary small">
            {meta.total === 0
              ? "0 results"
              : `Showing ${meta.from}–${meta.to} of ${meta.total}`}
          </span>
          <ul className="pagination pagination-sm mb-0">
            <li className={`page-item ${meta.current_page === 1 ? "disabled" : ""}`}>
              <button
                type="button"
                className="page-link"
                disabled={meta.current_page === 1}
                onClick={() => setPage(meta.current_page - 1)}
              >
                Previous
              </button>
            </li>
            {Array.from({ length: meta.last_page }, (_, i) => i + 1).map((n) => (
              <li className={`page-item ${n === meta.current_page ? "active" : ""}`} key={n}>
                <button type="button" className="page-link" onClick={() => setPage(n)}>
                  {n}
                </button>
              </li>
            ))}
            <li className={`page-item ${meta.current_page === meta.last_page ? "disabled" : ""}`}>
              <button
                type="button"
                className="page-link"
                disabled={meta.current_page === meta.last_page}
                onClick={() => setPage(meta.current_page + 1)}
              >
                Next
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* modals */}
      {/* Suspend modal */}
      <Modal
        show={showSuspend}
        onHide={() => setShowSuspend(false)}
        onExited={() => {
          setReason("");
          setNote("");
        }}
        centered
      >
        <Form onSubmit={confirmSuspend}>
          <Modal.Header closeButton>
            <Modal.Title as="h5">Suspend property manager</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p className="mb-3">
              You are about to suspend <strong>{suspendTarget?.name}</strong>. They will lose
              access to MaliCrest and cannot manage their {suspendTarget?.properties} properties
              until reactivated.
            </p>
            <Form.Group className="mb-3" controlId="suspendReason">
              <Form.Label>Reason</Form.Label>
              <Form.Select value={reason} onChange={(e) => setReason(e.target.value)} required>
                <option value="">Select a reason</option>
                {suspendReasons.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group controlId="suspendNote">
              <Form.Label>
                Note <span className="text-secondary">(optional)</span>
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                maxLength={300}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="light" onClick={() => setShowSuspend(false)}>
              Cancel
            </Button>
            <Button variant="danger" type="submit">
              {suspending ? "Suspending..." : "Suspend"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* activate modal */}
      <Modal
        show={showActivate}
        onHide={() => setShowActivate(false)}
      >
        <Form onSubmit={confirmActivate}>
          <Modal.Header closeButton>
            <Modal.Title as="h5">Activate property manager</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p className="mb-3">
              You are about to activate <strong>{activateTarget?.name}</strong>. They will regain
              access to MaliCrest and can manage their {activateTarget?.properties} properties.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="light" onClick={() => setShowActivate(false)}>
              Cancel
            </Button>
            <Button variant="success" type="submit">
              Activate
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}