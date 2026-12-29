import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

function formatDate(dateValue) {
  if (!dateValue) return "N/A";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function ItemList({ items, onDelete, deletingId }) {
  return (
    <div className="items-grid">
      {items.map((item) => (
        <article key={item._id} className="card item-card">
          <div className="item-card-top">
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

          <h2 className="item-title">{item.itemName}</h2>
          <p className="item-description">{item.description}</p>

          <dl className="item-meta">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div>
              <dt>Reported By</dt>
              <dd>
                {item.studentName} ({item.rollNumber})
              </dd>
            </div>
          </dl>

          <div className="item-actions">
            <Link to={`/items/${item._id}`} className="btn btn-secondary">
              View Details
            </Link>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onDelete(item)}
              disabled={deletingId === item._id}
            >
              {deletingId === item._id ? "Deleting..." : "Delete"}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
