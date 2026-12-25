import { useState, useEffect } from "react";
import { Button, Dropdown, Form, Modal } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Loading from "../../../components/common/Loading";
import ErrorMessage from "../../../components/common/ErrorMessage";
import EmptyState from "../../../components/common/EmptyState";
import api from "../../../lib/api";

const Properties = () => {

    const navigate = useNavigate();
    // states
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingError, setLoadingError] = useState(false);
    const [meta, setMeta] = useState({ current_page: 1, last_page: 1, from: 0, to: 0, total: 0 });
    const [page, setPage] = useState(1);

    const fetchProperties = async () => {
        setLoading(true);
        setLoadingError(false);

        try {
            const response = await api.get('/properties', {
                params: { page }
            });

            const { data, ...pagination } = response.data.data;

            setProperties(data);
            setMeta(pagination);

        } catch (error) {
            console.error('Failed to fetch properties:', error);
            setLoadingError(true);

        } finally {
            setLoading(false);
        }
    };

    const addProperty = async () => {
        navigate('/properties/create');
    }

    // Dropdown navigation
    const handleDropDownNav = (action, manager) => {
        switch (action) {
            case "view":
                navigate(`/users/property-managers/${manager.id}`);
                break;
            case "add-unit":
                navigate(`/property-manager/add-unit`);
                break;
            case "status":
                if (manager.status === "active") openSuspend(manager);
                else toggleStatus(manager.id);
                break;
            case "delete":
                remove(manager);
                break;
        }
    };

    useEffect(() => {
        fetchProperties();
    }, [page]);

    if (loading) return <Loading message="Loading properties..." />;

    if (loadingError) {
        return (
            <ErrorMessage
                message="Failed to load properties"
                onRetry={fetchProperties}
            />
        );
    }

    if (properties.length === 0) {
        return (
            <EmptyState
                title="No properties yet"
                message="Add your first property to get started."
                actionLabel="Add a property"
                onAction={() => addProperty()}
            />
        );
    }

    const stats = [
        { label: "Total managers", tone: "primary", value: 5 },
        { label: "Active", tone: "success", value: 9 },
        { label: "Inactive / suspended", tone: "warning", value: 8 },
        { label: "Properties managed", tone: "info", value: 0 },
    ];

    return (
        <>
            <div>
                {/* page header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h1 className="h2">Properties</h1>
                        <p className="text-secondary mb-0">Manage the people who run your properties.</p>
                    </div>
                    <Link to="/properties/create" className="btn btn-primary">
                        Add Property
                    </Link>
                </div>

                {/* stats */}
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

                {/* filters */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                        <label htmlFor="statusFilter" className="me-2 mb-0">Status:</label>
                        <select id="statusFilter" className="form-select">
                            <option value="">All</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="pending">Pending</option>
                        </select>
                    </div>
                    <div className="d-flex align-items-center">
                        <label htmlFor="searchInput" className="me-2 mb-0">Search:</label>
                        <input type="text" id="searchInput" className="form-control" placeholder="Search properties..." />
                    </div>
                    <div className="d-flex align-items-center">
                        <label htmlFor="sortSelect" className="me-2 mb-0">Sort by:</label>
                        <select id="sortSelect" className="form-select">
                            <option value="">Default</option>
                            <option value="name_asc">Name (A-Z)</option>
                            <option value="name_desc">Name (Z-A)</option>
                            <option value="date_asc">Date Added (Oldest)</option>
                            <option value="date_desc">Date Added (Newest)</option>
                        </select>
                    </div>
                </div>

                {/* table */}
                <div className="table-responsive">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Status</th>
                                <th>Date Added</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {properties.map((p) => (
                                <tr key={p.id}>
                                    <td>
                                        <div className="d-flex align-items-center gap-2">
                                            {/* <span className="avatar" aria-hidden="true">
                                                {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                                            </span> */}
                                            <div>
                                                <div className="fw-semibold">{p.property_name}</div>

                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`status-badge status-active`}>Active</span>
                                    </td>

                                    <td className="d-none d-lg-table-cell text-nowrap">
                                        {new Date(p.updated_at).toLocaleDateString("en-KE", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </td>
                                    <td className="text-end">
                                        <Dropdown align="end">
                                            <Dropdown.Toggle
                                                as="button"
                                                bsPrefix="dots-toggle"
                                                aria-label={`Actions for ${p.name}`}
                                            >
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                                    <circle cx="12" cy="5" r="2" />
                                                    <circle cx="12" cy="12" r="2" />
                                                    <circle cx="12" cy="19" r="2" />
                                                </svg>
                                            </Dropdown.Toggle>

                                            <Dropdown.Menu popperConfig={{ strategy: "fixed" }}>
                                                {/* TODO: link View and Edit to their pages */}
                                                <Dropdown.Item as="button">View</Dropdown.Item>
                                                <Dropdown.Item as="button" onClick={() => handleDropDownNav("add-unit", p)}>
                                                    Add unit
                                                </Dropdown.Item>
                                                <Dropdown.Item as="button">Edit</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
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
        </>
    )

}

export default Properties