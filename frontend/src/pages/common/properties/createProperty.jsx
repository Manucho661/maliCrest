import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../../assets/css/common/CreateProperty.css";
import api from "../../../lib/api";

const constituencies = {
  Nairobi: ["Westlands", "Kasarani"],
  Bungoma: ["Kimilili", "Webuye East"],
};

const emptyForm = {
  name: "",
  type: "",
  status: "active",
  units: "",
  floors: "",
  county: "",
  constituency: "",
  address: "",
  description: "",
};

export default function CreateProperty() {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [counties, setCounties] = useState([]);
  const [loadingCounties, setLoadingCounties] = useState(true);
  const [countiesError, setCountiesError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Changing the county clears the constituency, since its options change
  const handleCounty = (e) => {
    setForm({ ...form, county: e.target.value, constituency: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send `form` to your API
    console.log(form);
    setForm(emptyForm);
  };

  // useeffects
  useEffect(() => {
    const fetchCounties = async () => {
      try {
        // Fetch counties from your API and update the `constituencies` object
        // Example: const response = await api.get('/counties');
        // Update the `constituencies` object based on the response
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
                id="name"
                name="name"
                value={form.name}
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
                id="units"
                name="units"
                min="1"
                value={form.units}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-6 col-md-3">
              <label htmlFor="floors" className="form-label">Floors</label>
              <input
                type="number"
                className="form-control"
                id="floors"
                name="floors"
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
                value={form.county}
                required
                disabled={loadingCounties || !counties || counties.length <= 1}
              >
                {loadingCounties ? (
                  <option value="">Loading counties...</option>
                ) : counties && counties.length > 1 ? (
                  <>
                    <option value="">Select county</option>
                    {counties.map((county) => (
                      <option key={county.id} value={county.county_name}>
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
              <label htmlFor="constituency" className="form-label">Constituency</label>
              <select
                className="form-select"
                id="constituency"
                name="constituency"
                value={form.constituency}
                onChange={handleChange}
                disabled={!form.county}
                required
              >
                <option value="">
                  {form.county ? "Select constituency" : "Select a county first"}
                </option>
                {(constituencies[form.county] || []).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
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
          <button type="button" className="btn btn-light" onClick={() => navigate(-1)}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Create property
          </button>
        </div>
      </form>
    </div>
  );
}