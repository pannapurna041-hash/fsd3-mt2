import { useState } from "react";

const REPORT_TYPES = ["Lost", "Found"];
const CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];

const INITIAL_FORM = {
  itemName: "",
  description: "",
  reportType: "Lost",
  category: "Electronics",
  location: "",
  reportDate: new Date().toISOString().split("T")[0],
  studentName: "",
  rollNumber: "",
  contactEmail: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ItemForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError("");
  };

  const validate = () => {
    const requiredFields = [
      ["itemName", "Item Name"],
      ["description", "Description"],
      ["reportType", "Report Type"],
      ["category", "Category"],
      ["location", "Location"],
      ["reportDate", "Report Date"],
      ["studentName", "Student Name"],
      ["rollNumber", "Roll Number"],
      ["contactEmail", "Contact Email"],
    ];

    for (const [key, label] of requiredFields) {
      if (!String(formData[key] || "").trim()) {
        return `${label} is required.`;
      }
    }

    if (!EMAIL_REGEX.test(formData.contactEmail.trim())) {
      return "Please enter a valid contact email address.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setValidationError(error);
      return;
    }

    const succeeded = await onSubmit({
      ...formData,
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      location: formData.location.trim(),
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim(),
    });

    if (succeeded) {
      setFormData({
        ...INITIAL_FORM,
        reportDate: new Date().toISOString().split("T")[0],
      });
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {validationError && (
        <div className="alert alert-error" role="alert">
          {validationError}
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="itemName">Item Name *</label>
          <input
            id="itemName"
            name="itemName"
            type="text"
            value={formData.itemName}
            onChange={handleChange}
            placeholder="e.g., Black Dell Laptop Charger"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportType">Report Type *</label>
          <select
            id="reportType"
            name="reportType"
            value={formData.reportType}
            onChange={handleChange}
            required
          >
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Central Library 2nd Floor"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportDate">Report Date *</label>
          <input
            id="reportDate"
            name="reportDate"
            type="date"
            value={formData.reportDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="Enter your roll number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contactEmail">Contact Email *</label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            value={formData.contactEmail}
            onChange={handleChange}
            placeholder="student@campus.edu"
            required
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe distinguishing marks, color, brand, or contents..."
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Item Report"}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
