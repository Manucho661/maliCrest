const AddUnit = () => {

    const handleSubmit = async (e) => {
        e.preventDefault();
    }

    return (
        <>
            <div className="f-page">
                <div className="mb-4">
                    <h1 className="h4 fw-semibold mb-1">Create a Unit</h1>
                    <p className="text-secondary mb-0">Add a new unit to White house.</p>
                </div>
                <form action="f-card" onSubmit={handleSubmit}>
                    {/* Basic details */}
                    <section className="f-section">
                        <h2 className="section-title">Basic details</h2>
                        <div className="row g-3">
                            <div className="col-12 col-md-4">
                                <label htmlFor="name" className="form-label">Unit Number</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="property_name"
                                    name="property_name"

                                    required
                                />
                            </div>
                            <div className="col-6 col-md-4">
                                <label htmlFor="type" className="form-label">Unit Type</label>
                                <select
                                    className="form-select"
                                    id="type"
                                    name="type"

                                    required
                                >
                                    <option value="">Select type</option>
                                    <option value="apartment">Bed Sitter</option>
                                    <option value="maisonette">One Bedroom</option>
                                    <option value="commercial">Multiroom</option>
                                </select>
                            </div>
                            <div className="col-6 col-md-4">
                                <label htmlFor="type" className="form-label">Unit Type</label>
                                <select
                                    className="form-select"
                                    id="type"
                                    name="type"

                                    required
                                >
                                    <option value="">Select type</option>
                                    <option value="apartment">Bed Sitter</option>
                                    <option value="maisonette">One Bedroom</option>
                                    <option value="commercial">Multiroom</option>
                                </select>
                            </div>
                        </div>
                    </section>
                    <section className="cp-section">
                        <h2 className="cp-section-title">Building</h2>
                        <div className="row g-3">
                            <div className="col-6 col-md-3">
                                <label htmlFor="units" className="form-label">Number of units</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="total_units"
                                    name="total_units"
                                    min="1"
                                   
                                    required
                                />
                            </div>
                            <div className="col-6 col-md-3">
                                <label htmlFor="floors" className="form-label">Floors</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="total_floors"
                                    name="total_floors"
                                    min="1"
                                    
                                    required
                                />
                            </div>
                        </div>
                    </section>
                </form>
            </div>
        </>
    )

}

export default AddUnit;