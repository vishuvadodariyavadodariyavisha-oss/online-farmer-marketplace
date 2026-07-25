import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../../assets/styles/buyer-profile-order.css";

export default function BuyerOrders() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const buyerId = user?._id;

  const handleLogout = () => {
     localStorage.removeItem("user");  
    alert("You have been logged out.");
    window.location.href = "/home";
  };

  useEffect(() => {
    if (!buyerId) return;

    axios
      .get(`http://localhost:5000/order/getOrdersByBuyer/${buyerId}`)
      .then((res) => {
        setOrders(res.data.orders || []);
      })
      .catch((err) => console.log("Error fetching orders", err));
  }, [buyerId]);

  return (
    <div className="layout" style={{ marginTop: "100px" }}>

      {/* Sidebar */}
      <div className="sidebar">
        <div className="profile-info">
          <div className="profile-circle">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <div className="profile-name">{user?.name || "User"}</div>
        </div>

        <ul>
          <li>
            <Link to="/buyer-profile">My Account</Link>
          </li>
          <li>
            <Link to="/buyer-order" className="active">My Orders</Link>
          </li>
          <li>
            <Link to="/buyer-payment">Payment</Link>
          </li>
          <li>
            <Link to="/forget-pass">Change password</Link>
          </li>
        </ul>
        <button className="b-logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {/* Main */}
      <main className="main">
        <h1>My Orders 📦</h1>

        <div id="ordersArea">
          {orders.length === 0 ? (
            <div className="empty">
              <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                <g fill="none" fillRule="evenodd">
                  <path d="M16 22 L48 22 L44 54 L20 54 Z" fill="#fff"></path>
                  <path
                    d="M20 22 C20 13 24 10 32 10 C40 10 44 13 44 22"
                    stroke="#d1d5db"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path d="M22 26 L42 26" stroke="#d1d5db" strokeWidth="2"></path>
                  <circle cx="32" cy="36" r="6" fill="#eaeff4"></circle>
                </g>
              </svg>
              <h3>No Orders Found</h3>
              <p>You haven't ordered anything yet — start shopping!</p>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((o) => (
                <div className="order-card" key={o._id}>
                  <div className="order-row">
                    <div className="order-id">ORD-{o._id.slice(-6)}</div>

                  </div>

                  <div style={{ color: "#666", marginBottom: "8px" }}>
                    Date: {new Date(o.createdAt).toLocaleDateString()}
                  </div>

                  <div style={{ fontWeight: "700" }}>
                    Total: ₹{o.totalAmount}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
