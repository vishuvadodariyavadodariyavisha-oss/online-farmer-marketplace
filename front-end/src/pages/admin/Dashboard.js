import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../../assets/styles/dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    orders: 0,
    products: 0,
    users: 0,
    feedbacks: 0,
  });

  const handleLogout = () => {
    alert("You have been logged out.");
    window.location.href = "/login";
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/getStats");
        setStats(res.data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="Dasboard-panel-page">
      <button className="dlogout-btn" onClick={handleLogout}>Logout</button>

      <div className="dashboard">
        <aside className="sidebar">
          <h2>Farmer Marketplace</h2>
          <ul>
            <li><Link to="/admin/Dashboard">Dashboard</Link></li>
            <li><Link to="/admin">Users</Link></li>
            <li><Link to="/admin/product">Products</Link></li>
            <li><Link to="/admin/order">Orders</Link></li>
            <li><Link to="/admin/feedback">Feedback</Link></li>
          </ul>
        </aside>

        {/* Main Content */}
<div className="main">
  <h1 className="dashboard-title">Dashboard</h1>

  <div className="card-box">

    <div className="card">
      <div className="card-title">🛒 Orders</div>
      <div className="card-value">{stats.orders}</div>
    </div>

    <div className="card">
      <div className="card-title">📦 Products</div>
      <div className="card-value">{stats.products}</div>
    </div>

    <div className="card">
      <div className="card-title">👤 Users</div>
      <div className="card-value">{stats.users}</div>
    </div>

    <div className="card">
      <div className="card-title">⭐ Feedbacks</div>
      <div className="card-value">{stats.feedbacks}</div>
    </div>

  </div>
</div>
      </div>
    </div>
  );
}

export default Dashboard;
