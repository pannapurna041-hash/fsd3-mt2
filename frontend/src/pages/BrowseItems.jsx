import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ItemList from "../components/ItemList.jsx";
import { deleteItem, getItems } from "../services/item.service.js";

const REPORT_TYPES = ["Lost", "Found"];
const CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    let ignore = false;

    const timer = setTimeout(async () => {
      setLoading(true);
      setErrorMessage("");
      try {
        const data = await getItems({ search, reportType, category });
        if (!ignore) {
          setItems(data);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(error.message || "Failed to load reported items.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }, 200);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search, reportType, category]);

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.itemName}"?`
    );
    if (!confirmed) return;

    setDeletingId(item._id);
    setErrorMessage("");
    try {
      await deleteItem(item._id);
      setItems((prev) => prev.filter((entry) => entry._id !== item._id));
    } catch (error) {
      setErrorMessage(error.message || "Failed to delete item report.");
    } finally {
      setDeletingId("");
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setReportType("");
    setCategory("");
  };

  const hasActiveFilters = Boolean(search.trim() || reportType || category);

  return (
    <section className="page">
      <div className="page-header page-header-row">
        <div>
          <h1>Browse Reported Items</h1>
          <p>Search by item name or filter by report type and category.</p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report New Item
        </Link>
      </div>

      <div className="card filters-bar">
        <div className="form-group">
          <label htmlFor="search">Search by Item Name</label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search item name..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="filter-type">Report Type</label>
          <select
            id="filter-type"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="">All Types</option>
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-secondary filter-reset-btn"
            onClick={handleResetFilters}
          >
            Clear Filters
          </button>
        )}
      </div>

      {errorMessage && (
        <div className="alert alert-error" role="alert">
          {errorMessage}
        </div>
      )}

      {loading ? (
        <div className="card state-box">Loading items...</div>
      ) : items.length === 0 ? (
        <div className="card state-box">
          <p>No item reports match your criteria.</p>
          {hasActiveFilters ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
          ) : (
            <Link to="/report" className="btn btn-primary">
              Report an Item
            </Link>
          )}
        </div>
      ) : (
        <ItemList
          items={items}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}

export default BrowseItems;
