import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile({ user, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("loggedInUser");
    onLogout();
    navigate("/login");
  }

  if (!user) {
    navigate("/login");
    return null;
  }

  const initials = user.name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-avatar">{initials}</div>
        <h2 className="profile-name">{user.name}</h2>
        <p className="profile-email">{user.email}</p>

        <div className="profile-section">
          <h3>Account details</h3>
          <div className="profile-row">
            <span className="profile-label">Name</span>
            <span className="profile-value">{user.name}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Email</span>
            <span className="profile-value">{user.email}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Member since</span>
            <span className="profile-value">{new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long" })}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Status</span>
            <span className="profile-value profile-active">Active</span>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Profile;