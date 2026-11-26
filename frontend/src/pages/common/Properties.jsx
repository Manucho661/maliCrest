import { useState, useEffect } from "react";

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
            <div>The properties page</div>
        </>
    )

}

export default Properties