import { useState, useEffect } from "react";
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
                            <tr>

                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>
        </>
    )

}

export default Properties