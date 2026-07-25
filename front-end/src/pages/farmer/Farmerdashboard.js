import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../assets/styles/fardash.css';

function FarmerDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id || user?.id;

  useEffect(() => {
    if (!userId || user?.role !== "farmer") {
      navigate("/login");
    }
  }, [userId, user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert(" Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="far-dash-wrapper">
      {/* 🧭 Sidebar */}
      <aside className="far-sidebar">
        <h2 className="far-logo">🌾 Farmer Panel</h2>
        <nav>
          <Link to="/farmer/add-product" className="far-nav-link">Add Product</Link>
          <Link to="/farmer/my-product" className="far-nav-link">My Products</Link>
          <Link to="/farmer/order-list" className="far-nav-link">Order List</Link>
        </nav>
        <button onClick={handleLogout} className="far-logout">Logout</button>
      </aside>

      {/* 📊 Main Content */}
      <main className="far-main">
        <header className="far-header">
          <h1>Welcome, {user?.name || "Farmer"} 👨‍🌾</h1>
          <p>Your dashboard overview and quick actions</p>
        </header>

        <div className="far-card-container">
          <div className="far-card">
            <h3>Add New Product</h3>
            <p>List fresh crops or goods to sell directly to buyers.</p>
            <Link to="/farmer/add-product" className="far-btn">Go</Link>
          </div>

          <div className="far-card">
            <h3>My Products</h3>
            <p>View, update, or remove your existing product listings.</p>
            <Link to="/farmer/my-product" className="far-btn">Open</Link>
          </div>

          <div className="far-card">
            <h3>Order List</h3>
            <p>Track customer orders, deliveries, and payments easily.</p>
            <Link to="/farmer/order-list" className="far-btn">View</Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default FarmerDashboard;
