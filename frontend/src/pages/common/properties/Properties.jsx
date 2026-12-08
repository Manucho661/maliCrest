import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Properties = () => {
    // states
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [meta, setMeta] = useState({ current_page: 1, last_page: 1, from: 0, to: 0, total: 0 });
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await api.get('/properties', { params: { page } });
                const { data, ...pagination } = response.data.data;

                setProperties(data);
                setMeta(pagination);
            } catch (error) {
                console.error('Failed to fetch managers:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, [page]);

    if (loading) {
        return <p>Loading properties...</p>;
    }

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
                <div className="row mb-4">
                    <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">Total Properties</h5>
                                <p className="card-text display-6">{meta.total}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">Active Properties</h5>
                                <p className="card-text display-6">{meta.total}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">Inactive Properties</h5>
                                <p className="card-text display-6">{meta.total}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">Pending Properties</h5>
                                <p className="card-text display-6">{meta.total}</p>
                            </div>
                        </div>
                    </div>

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