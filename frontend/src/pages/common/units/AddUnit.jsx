import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../../lib/api";
import toast from "react-hot-toast";

const AddUnit = () => {
    // url values
    const navigate = useNavigate();
    const { propertyId } = useParams();
    const [searchParams] = useSearchParams();
    const propertyName = searchParams.get("propertyName");
    useEffect(() => {
        if (!propertyId || !propertyName?.trim()) {
            navigate("/", { replace: true });
        }
    }, [propertyId, propertyName, navigate]);
    // states
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [unitTypes, setUniTypes] = useState([]);
    const [unitTypesLoading, setUniTypesLoading] = useState(true);
    const [unitTypesError, setUniTypesError] = useState(false);
    const [form, setForm] = useState({
        property_id: propertyId,
        unit_number: "",
        unit_type_id: "",
        floor_number: "",
        rent_amount: ""
    });

    // useEffects
    useEffect(() => {
        console.log('use effect is working');
        const fetchUnitTypes = async () => {
            try {
                const response = await api.get("/unit-types");
                const unitTypesData = response.data.data;
                setUniTypes(unitTypesData);
                setUniTypesLoading(false);
            } catch (error) {
                console.error("Failed to fetch unit:", error);
                setUniTypesError("Failed to fetch units");
                setUniTypesLoading(false);
            }
        }
        fetchUnitTypes();
    }, []);

    const handleChange = (e) => {

        const { name, value } = e.target;
        console.log(value);
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);

        try {
            const response = await api.post("/units", form);

            toast.success(
                response.data?.message || "Unit created successfully!"
            );

            navigate("/property-manager/units");

        } catch (error) {
            console.error("Unit creation failed:", error);

            const message =
                error.response?.data?.message ||
                "Failed to create unit. Please try again.";

            toast.error(message);

        } finally {
            setIsSubmitting(false);
        }
    }

    console.log(form);
    return (
        <>
            <div className="f-page d-flex justify-content-center">
                <div>
                    <div className="mb-4 d-flex justify-content-center">
                        <div>
                            <h1 className="h4 fw-semibold mb-1 text-center">Create a Unit</h1>
                            <p className="text-secondary mb-0">Add a new unit to {propertyName}</p>
                        </div>

                    </div>
                    <div className="">
                        <form className="f-card p-4" onSubmit={handleSubmit}>
                            {/* Basic details */}
                            <section className="f-section">
                                <h2 className="f-section-title">Basic details</h2>
                                <div className="row g-3">
                                    <div className="col-12 col-md-4">
                                        <label htmlFor="unit_number" className="form-label">Unit Number</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="unit_number"
                                            name="unit_number"
                                            value={form.unit_number}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-6 col-md-4">
                                        <label htmlFor="unit_type_id" className="form-label">Unit Type</label>
                                        <select
                                            className={`form-select ${unitTypesLoading
                                                ? 'text-muted fst-italic'
                                                : unitTypesError
                                                    ? 'text-danger'
                                                    : ''
                                                }`}
                                            id="unit_type_id"
                                            name="unit_type_id"
                                            value={form.unit_type_id}
                                            onChange={handleChange}
                                            disabled={unitTypesLoading || unitTypesError}
                                            required
                                        >
                                            <option value="">
                                                {unitTypesLoading
                                                    ? 'Loading...'
                                                    : unitTypesError
                                                        ? 'Error Loading Types'
                                                        : 'Select type'}
                                            </option>

                                            {!unitTypesLoading &&
                                                !unitTypesError &&
                                                unitTypes.map((unitType) => (
                                                    <option key={unitType.id} value={unitType.id}>
                                                        {unitType.name}
                                                    </option>
                                                ))}
                                        </select>
                                    </div>
                                    <div className="col-6 col-md-4">
                                        <label htmlFor="floor_number" className="form-label">Floor number</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="floor_number"
                                            onChange={handleChange}
                                            name="floor_number"
                                            min="1"
                                            required
                                        />
                                    </div>
                                </div>
                            </section>
                            <section className="f-section">
                                <h2 className="f-section-title">Financials</h2>
                                <div className="row g-3">
                                    <div className="col-6 col-md-3">
                                        <label htmlFor="rent_amount" className="form-label">Rent amount</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="rent_amount"
                                            onChange={handleChange}
                                            value={form.rent_amount}
                                            name="rent_amount"
                                            min="1"
                                            required
                                        />
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <label htmlFor="floors" className="form-label">Deposit amount</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="total_floors"
                                            onChange={handleChange}
                                            name="total_floors"
                                            min="1"
                                            required
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="description" className="form-label">
                                            Description <span className="text-secondary">(optional)</span>
                                        </label>
                                        <textarea
                                            className="form-control"
                                            id="description"
                                            name="description"
                                            rows={3}
                                            maxLength={300}
                                        />
                                    </div>

                                    <div className="cp-actions">
                                        <button
                                            type="button"
                                            className="btn btn-light"
                                            onClick={() => navigate(-1)}
                                            disabled={isSubmitting}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <span
                                                        className="spinner-border spinner-border-sm me-2"
                                                        aria-hidden="true"
                                                    ></span>
                                                    Creating unit...
                                                </>
                                            ) : (
                                                "Create unit"
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </section>
                        </form>
                    </div>

                </div>

            </div>
        </>
    )

}

export default AddUnit;