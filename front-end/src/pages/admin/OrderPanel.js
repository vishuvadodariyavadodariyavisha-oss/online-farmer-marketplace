import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../../assets/styles/order-panel.css";

function OrderPanel() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/order/getAllOrders");
      setOrders(res.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Delete row
  const deleteRow = async (_id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await axios.delete(`http://localhost:5000/order/deleteOrder/${_id}`);
        alert("Order deleted successfully!");
        setOrders((prev) => prev.filter((o) => o._id !== _id));
      } catch (err) {
        console.error("Error deleting order:", err);
      }
    }
  };

  // Search filter
  const filteredOrders = orders.filter((order) => {
    const buyerName = order.userId?.name || "";
    const amount = order.totalAmount?.toString() || "";
    return (
      buyerName.toLowerCase().includes(search.toLowerCase()) ||
      amount.includes(search)
    );
  });

  // Logout
  const handleLogout = () => {
    alert("You have been logged out.");
    window.location.href = "/login";
  };

  return (
    <div className="order-panel-page">
      <button className="dlogout-btn" onClick={handleLogout}>Logout</button>

      <div className="dashboard">
        {/* Sidebar */}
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
        <div className="ad-container">
          <div className="ad-header-admin">
            <h1>Order Management</h1>
            <input
              type="text"
              className="search-input"
              placeholder="Search by buyer or amount"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table id="orderTable">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Buyer Name</th>
                <th>Amount (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order._id}>
                    <td>{order._id}</td>
                    <td>{order.userId?.name || "Unknown"}</td>
                    <td>{order.totalAmount}</td>
                    <td>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => deleteRow(order._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} style={{ textAlign: "center" }}>No orders found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default OrderPanel;
