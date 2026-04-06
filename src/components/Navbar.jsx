import "./Navbar.css";
import { Link, useLocation } from "react-router-dom";

function Navbar({ keyword, location: loc, onKeywordChange, onLocationChange, user }) {
  const location = useLocation();

  const initials = user?.name
    ?.split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase();

  return (
    <nav className="navbar">
      <Link to="/">
        <h2 className="logo">Seenudev</h2>
      </Link>

      <div className="search-bar">
        <div className="search-group">
          <span className="search-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </span>
          <input
            type="text"
            placeholder="Job title, keywords, or company"
            className="search-input"
            value={keyword}
            onChange={e => onKeywordChange(e.target.value)}
          />
        </div>
        <div className="search-divider" />
        <div className="search-group">
          <span className="search-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
          </span>
          <input
            type="text"
            placeholder="City or remote"
            className="search-input"
            value={loc}
            onChange={e => onLocationChange(e.target.value)}
          />
        </div>
      </div>

      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/saved" className={location.pathname === "/saved" ? "active" : ""}>Saved</Link>
        {user ? (
          <Link to="/profile" className="nav-avatar" title={user.name}>
            {initials}
          </Link>
        ) : (
          <Link to="/login" className={location.pathname === "/login" ? "active" : ""}>Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;