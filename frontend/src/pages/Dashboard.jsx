import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service.js";

const STAT_CARDS = [
  { key: "totalReports", label: "Total Reports", accent: "stat-total" },
  { key: "lostItems", label: "Lost Items", accent: "stat-lost" },
  { key: "foundItems", label: "Found Items", accent: "stat-found" },
  { key: "openReports", label: "Open Reports", accent: "stat-open" },
  { key: "returnedItems", label: "Returned Items", accent: "stat-returned" },
];

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadStats = async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      setErrorMessage(error.message || "Failed to load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <section className="page">
      <div className="page-header page-header-row">
        <div>
          <h1>Campus Lost &amp; Found Dashboard</h1>
          <p>Overview of reported lost and found items across campus.</p>
        </div>
        <div className="header-actions">
          <Link to="/report" className="btn btn-primary">
            + Report Item
          </Link>
          <Link to="/items" className="btn btn-secondary">
            Browse Items
          </Link>
        </div>
      </div>

      {errorMessage && (
        <div className="alert alert-error" role="alert">
          <span>{errorMessage}</span>
          <button type="button" className="btn btn-secondary" onClick={loadStats}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card state-box">Loading dashboard statistics...</div>
      ) : (
        <div className="stats-grid">
          {STAT_CARDS.map(({ key, label, accent }) => (
            <div key={key} className={`card stat-card ${accent}`}>
              <span className="stat-label">{label}</span>
              <strong className="stat-value">{stats?.[key] ?? 0}</strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Dashboard;
