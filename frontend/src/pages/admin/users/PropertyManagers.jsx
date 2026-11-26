import { useState } from "react";
import "../../../assets/css/admin/PropertyManagers.css";

const PAGE_SIZE = 5;

const initialManagers = [
  { id: 1, name: "Grace Wanjiru", email: "grace.wanjiru@example.com", phone: "+254 712 345 678", properties: 8, units: 64, status: "active", joined: "2024-02-14" },
  { id: 2, name: "Brian Otieno", email: "brian.otieno@example.com", phone: "+254 722 456 789", properties: 5, units: 38, status: "active", joined: "2024-03-09" },
  { id: 3, name: "Faith Mwangi", email: "faith.mwangi@example.com", phone: "+254 733 567 890", properties: 12, units: 110, status: "active", joined: "2023-11-21" },
  { id: 4, name: "Kevin Kiprop", email: "kevin.kiprop@example.com", phone: "+254 701 678 901", properties: 3, units: 21, status: "inactive", joined: "2024-06-30" },
  { id: 5, name: "Mercy Achieng", email: "mercy.achieng@example.com", phone: "+254 711 789 012", properties: 6, units: 45, status: "active", joined: "2024-01-18" },
  { id: 6, name: "Peter Kamau", email: "peter.kamau@example.com", phone: "+254 720 890 123", properties: 2, units: 14, status: "suspended", joined: "2024-08-05" },
  { id: 7, name: "Lucy Njeri", email: "lucy.njeri@example.com", phone: "+254 734 901 234", properties: 9, units: 72, status: "active", joined: "2023-09-12" },
  { id: 8, name: "Samuel Mutua", email: "samuel.mutua@example.com", phone: "+254 745 012 345", properties: 4, units: 30, status: "active", joined: "2024-04-27" },
  { id: 9, name: "Esther Chebet", email: "esther.chebet@example.com", phone: "+254 757 123 456", properties: 7, units: 52, status: "inactive", joined: "2024-05-16" },
  { id: 10, name: "Daniel Odhiambo", email: "daniel.odhiambo@example.com", phone: "+254 768 234 567", properties: 10, units: 88, status: "active", joined: "2023-12-02" },
  { id: 11, name: "Naomi Wafula", email: "naomi.wafula@example.com", phone: "+254 790 345 678", properties: 1, units: 8, status: "suspended", joined: "2024-09-19" },
  { id: 12, name: "Joseph Karanja", email: "joseph.karanja@example.com", phone: "+254 702 456 789", properties: 6, units: 47, status: "active", joined: "2024-07-08" },
];

export default function PropertyManagers() {
  const [managers, setManagers] = useState(initialManagers);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  // Filter, then paginate
  const term = search.trim().toLowerCase();
  const filtered = managers.filter(
    (m) =>
      (status === "all" || m.status === status) &&
      (!term ||
        m.name.toLowerCase().includes(term) ||
        m.email.toLowerCase().includes(term) ||
        m.phone.includes(term))
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const stats = [
    { label: "Total managers", tone: "primary", value: managers.length },
    { label: "Active", tone: "success", value: managers.filter((m) => m.status === "active").length },
    { label: "Inactive / suspended", tone: "warning", value: managers.filter((m) => m.status !== "active").length },
    { label: "Properties managed", tone: "info", value: managers.reduce((sum, m) => sum + m.properties, 0) },
  ];

  const toggleStatus = (id) =>
    setManagers(
      managers.map((m) =>
        m.id === id ? { ...m, status: m.status === "active" ? "suspended" : "active" } : m
      )
    );

  const remove = (manager) => {
    if (window.confirm(`Delete ${manager.name}? This cannot be undone.`)) {
      setManagers(managers.filter((m) => m.id !== manager.id));
    }
  };

  return (
    <div className="pm-page">
      {/* Page header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 className="h4 fw-semibold mb-1">Property managers</h1>
          <p className="text-secondary mb-0">Manage the people who run your properties.</p>
        </div>
        {/* TODO: open an add-manager form or modal */}
        <button type="button" className="btn btn-primary">
          Add property manager
        </button>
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
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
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
                <th className="d-none d-lg-table-cell text-center">Units</th>
                <th>Status</th>
                <th className="d-none d-lg-table-cell">Joined</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-secondary py-5">
                    No property managers match your search.
                  </td>
                </tr>
              )}
              {visible.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <span className="avatar" aria-hidden="true">
                        {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </span>
                      <div>
                        <div className="fw-semibold">{m.name}</div>
                        <div className="text-secondary small">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="d-none d-md-table-cell text-nowrap">{m.phone}</td>
                  <td className="text-center">{m.properties}</td>
                  <td className="d-none d-lg-table-cell text-center">{m.units}</td>
                  <td>
                    <span className={`status-badge status-${m.status}`}>{m.status}</span>
                  </td>
                  <td className="d-none d-lg-table-cell text-nowrap">
                    {new Date(m.joined).toLocaleDateString("en-KE", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="text-end text-nowrap">
                    {/* TODO: link View and Edit to their pages */}
                    <button type="button" className="action-link">View</button>
                    <button type="button" className="action-link">Edit</button>
                    <button type="button" className="action-link neutral" onClick={() => toggleStatus(m.id)}>
                      {m.status === "active" ? "Suspend" : "Activate"}
                    </button>
                    <button type="button" className="action-link danger" onClick={() => remove(m)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pm-footer d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span className="text-secondary small">
            {filtered.length === 0
              ? "0 results"
              : `Showing ${start + 1}–${start + visible.length} of ${filtered.length}`}
          </span>
          <ul className="pagination pagination-sm mb-0">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button type="button" className="page-link" onClick={() => setPage(currentPage - 1)}>
                Previous
              </button>
            </li>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <li className={`page-item ${n === currentPage ? "active" : ""}`} key={n}>
                <button type="button" className="page-link" onClick={() => setPage(n)}>
                  {n}
                </button>
              </li>
            ))}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <button type="button" className="page-link" onClick={() => setPage(currentPage + 1)}>
                Next
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}