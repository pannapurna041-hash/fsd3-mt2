import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import {
  deleteItem,
  getItemById,
  updateItem,
} from "../services/item.service.js";

function formatDate(dateValue, includeTime = false) {
  if (!dateValue) return "N/A";
  const options = includeTime
    ? {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    : { year: "numeric", month: "short", day: "numeric" };
  return new Date(dateValue).toLocaleString("en-IN", options);
}

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let ignore = false;

    const loadItem = async () => {
      setLoading(true);
      setErrorMessage("");
      try {
        const data = await getItemById(id);
        if (!ignore) {
          setItem(data);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(error.message || "Failed to load item details.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadItem();
    return () => {
      ignore = true;
    };
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    setUpdatingStatus(newStatus);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const updated = await updateItem(id, { status: newStatus });
      setItem(updated);
      setSuccessMessage(`Item status updated to ${updated.status}.`);
    } catch (error) {
      setErrorMessage(error.message || "Failed to update item status.");
    } finally {
      setUpdatingStatus("");
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item?.itemName || "this item"}"?`
    );
    if (!confirmed) return;

    setDeleting(true);
    setErrorMessage("");
    try {
      await deleteItem(id);
      navigate("/items");
    } catch (error) {
      setErrorMessage(error.message || "Failed to delete item.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page">
        <div className="card state-box">Loading item details...</div>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="page">
        <div className="alert alert-error" role="alert">
          {errorMessage || "Item report not found."}
        </div>
        <Link to="/items" className="btn btn-secondary">
          Back to Browse Items
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-header page-header-row">
        <div>
          <Link to="/items" className="back-link">
            ← Back to Browse Items
          </Link>
          <h1>{item.itemName}</h1>
        </div>
        <div className="details-badges">
          <span
            className={
              item.reportType === "Lost"
                ? "type-pill type-lost"
                : "type-pill type-found"
            }
          >
            {item.reportType}
          </span>
          <StatusBadge status={item.status} />
        </div>
      </div>

      {successMessage && (
        <div className="alert alert-success" role="status">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="alert alert-error" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="card details-card">
        <div className="details-section">
          <h2>Description</h2>
          <p>{item.description}</p>
        </div>

        <dl className="details-grid">
          <div>
            <dt>Category</dt>
            <dd>{item.category}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{item.location}</dd>
          </div>
          <div>
            <dt>Report Date</dt>
            <dd>{formatDate(item.reportDate)}</dd>
          </div>
          <div>
            <dt>Student Name</dt>
            <dd>{item.studentName}</dd>
          </div>
          <div>
            <dt>Roll Number</dt>
            <dd>{item.rollNumber}</dd>
          </div>
          <div>
            <dt>Contact Email</dt>
            <dd>
              <a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a>
            </dd>
          </div>
          <div>
            <dt>Reported At</dt>
            <dd>{formatDate(item.createdAt, true)}</dd>
          </div>
          <div>
            <dt>Last Updated</dt>
            <dd>{formatDate(item.updatedAt, true)}</dd>
          </div>
        </dl>

        <div className="details-actions">
          <div className="status-actions">
            <span className="status-label">Update Status:</span>
            <button
              type="button"
              className="btn btn-warning"
              onClick={() => handleStatusChange("Claimed")}
              disabled={
                item.status === "Claimed" ||
                Boolean(updatingStatus) ||
                deleting
              }
            >
              {updatingStatus === "Claimed"
                ? "Updating..."
                : "Mark as Claimed"}
            </button>
            <button
              type="button"
              className="btn btn-success"
              onClick={() => handleStatusChange("Returned")}
              disabled={
                item.status === "Returned" ||
                Boolean(updatingStatus) ||
                deleting
              }
            >
              {updatingStatus === "Returned"
                ? "Updating..."
                : "Mark as Returned"}
            </button>
          </div>

          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={deleting || Boolean(updatingStatus)}
          >
            {deleting ? "Deleting..." : "Delete Report"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ItemDetails;
