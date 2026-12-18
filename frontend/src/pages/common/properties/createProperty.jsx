import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../../assets/css/common/CreateProperty.css";
import api from "../../../lib/api";
import toast from "react-hot-toast";


export default function CreateProperty() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    property_name: "",
    type: "",
    status: "active",
    total_units: "",
    total_floors: "",
    county: "",
    constituency_id: "",
    address: "",
    description: "",
  });
  const [counties, setCounties] = useState([]);
  const [loadingCounties, setLoadingCounties] = useState(true);
  const [countiesError, setCountiesError] = useState(null);
  const [selectedCountyId, setSelectedCountyId] = useState("");
  const [constituencies, setConstituencies] = useState([]);
  const [loadingConstituencies, setLoadingConstituencies] = useState(false);
  const [constituenciesError, setConstituenciesError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {

    const { name, value } = e.target;
    console.log(value);
    setForm({ ...form, [name]: value });
  };

  // Changing the county clears the constituency, since its options change
  const handleCounty = (e) => {
    setForm({ ...form, county: e.target.value, constituency: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await api.post("/properties", form);

      toast.success(
        response.data?.message || "Property created successfully!"
      );

      navigate("/property-manager/properties");

    } catch (error) {
      console.error("Property creation failed:", error);

      const message =
        error.response?.data?.message ||
        "Failed to create property. Please try again.";

      toast.error(message);

    } finally {
      setIsSubmitting(false);
    }
  };

  // useeffects
  useEffect(() => {
    const fetchCounties = async () => {
      try {
        // Fetch counties from your API and update the `constituencies` object
        const response = await api.get("/counties");
        const countiesData = response.data.data;
        setCounties(countiesData);
        setLoadingCounties(false);
      } catch (error) {
        console.error("Failed to fetch counties:", error);
        setCountiesError("Failed to fetch counties");
        setLoadingCounties(false);
      }
    }
    fetchCounties();

  }, []);

  // get county constituencies
  const getCountyConstituencies = async (e) => {
    const selectedId = e.target.value;

    setSelectedCountyId(selectedId);

    // Clear previous constituencies and selection
    setConstituencies([]);
    setForm((prev) => ({
      ...prev,
      constituency: "",
    }));

    setConstituenciesError("");

    // Don't make an API request if no county is selected
    if (!selectedId) return;

    setLoadingConstituencies(true);

    try {
      const response = await api.get(`/counties/${selectedId}`);

      const countyData = response.data.data;

      setConstituencies(countyData.constituencies || []);

    } catch (error) {
      console.error("Failed to fetch county constituencies:", error);

      setConstituenciesError(
        error.response?.data?.message ||
        "Failed to load constituencies. Please try again."
      );

    } finally {
      setLoadingConstituencies(false);
    }
  };

  return (
    <div className="cp-page">
      <div className="mb-4">
        <h1 className="h4 fw-semibold mb-1">Create property</h1>
        <p className="text-secondary mb-0">Add a new property to MaliCrest.</p>
      </div>

      <form className="cp-card" onSubmit={handleSubmit}>
        {/* Basic details */}
        <section className="cp-section">
          <h2 className="cp-section-title">Basic details</h2>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label htmlFor="name" className="form-label">Property name</label>
              <input
                type="text"
                className="form-control"
                id="property_name"
                name="property_name"
                value={form.property_name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-6 col-md-3">
              <label htmlFor="type" className="form-label">Type</label>
              <select
                className="form-select"
                id="type"
                name="type"
                value={form.type}
                onChange={handleChange}
                required
              >
                <option value="">Select type</option>
                <option value="apartment">Apartment block</option>
                <option value="maisonette">Maisonettes</option>
                <option value="commercial">Commercial</option>
                <option value="mixed">Mixed use</option>
              </select>
            </div>
            <div className="col-6 col-md-3">
              <label htmlFor="status" className="form-label">Status</label>
              <select
                className="form-select"
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </section>

        {/* Building */}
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
                value={form.total_units}
                onChange={handleChange}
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
                value={form.floors}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="cp-section">
          <h2 className="cp-section-title">Location</h2>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label htmlFor="county" className="form-label">County</label>
              <select
                className="form-select"
                id="county"
                name="county"
                value={selectedCountyId}
                required
                onChange={getCountyConstituencies}
                disabled={loadingCounties || !counties || counties.length <= 1}
              >
                {loadingCounties ? (
                  <option value="">Loading counties...</option>
                ) : counties && counties.length > 1 ? (
                  <>
                    <option value="">Select county</option>
                    {counties.map((county) => (
                      <option key={county.id} value={county.id}>
                        {county.county_name}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value="">Failed to fetch counties</option>
                )}
              </select>
            </div>
            <div className="col-12 col-md-6">
              <label htmlFor="constituency" className="form-label">
                Constituency
              </label>

              <select
                className="form-select"
                id="constituency_id"
                name="constituency_id"
                value={form.constituency_id}
                onChange={handleChange}
                disabled={!selectedCountyId || loadingConstituencies || !!constituenciesError}
                required
              >
                <option value="">
                  {!selectedCountyId
                    ? "Select a county first"
                    : loadingConstituencies
                      ? "Loading constituencies..."
                      : constituenciesError
                        ? "Failed to load constituencies"
                        : constituencies.length === 0
                          ? "No constituencies found"
                          : "Select constituency"}
                </option>

                {constituencies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.constituency_name}
                  </option>
                ))}
              </select>

              {constituenciesError && (
                <div className="text-danger small mt-1">
                  {constituenciesError}
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 ms-1"
                    onClick={() => {
                      getCountyConstituencies({
                        target: { value: selectedCountyId },
                      });
                    }}
                  >
                    Retry
                  </button>
                </div>
              )}
            </div>
            <div className="col-12">
              <label htmlFor="address" className="form-label">Street / physical address</label>
              <input
                type="text"
                className="form-control"
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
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
                value={form.description}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>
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
                Creating property...
              </>
            ) : (
              "Create property"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}