import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <NavLink to="/" className="brand">
          Campus Lost &amp; Found
        </NavLink>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/report"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Report Item
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Browse Items
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
