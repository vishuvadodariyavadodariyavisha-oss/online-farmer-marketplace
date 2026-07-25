import { NavLink } from "react-router-dom";
import "../../assets/styles/sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="top-links">
        <div className="logo">Admin Panel</div>

        <NavLink className="nav-item" to="/admin/dashboard">
          📊 Dashboard
        </NavLink>

        <NavLink className="nav-item" to="/admin/users">
          👤 Users
        </NavLink>

        <NavLink className="nav-item" to="/admin/products">
          📦 Products
        </NavLink>

        <NavLink className="nav-item" to="/admin/reviews">
          ⭐ Reviews
        </NavLink>
      </div>

      <div className="logout-btn">🔓 Logout</div>
    </div>
  );
}
