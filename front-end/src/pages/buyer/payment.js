import React from "react";
import { Link } from "react-router-dom";
import "../../assets/styles/buyer-profile-payment.css";

export default function BuyerPayment() {
  // Get user data from localStorage (or your auth context)
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userName = user.name || "User"; // fallback if name not found
  const userInitial = userName.charAt(0).toUpperCase();

  const handleLogout = () => {
     localStorage.removeItem("user");  
    alert("You have been logged out.");
    window.location.href = "/home";
  };

  return (
    <div className="container">

      {/* Sidebar */}
      <div className="sidebar">
        <div className="profile-info">
          <div className="profile-circle">{userInitial}</div>
          <div className="profile-name">{userName}</div>
        </div>

        <ul>
          <li>
            <Link to="/buyer-profile">My Account</Link>
          </li>

          <li>
            <Link to="/buyer-order">My Orders</Link>
          </li>

          <li>
            <Link to="/buyer-payment" className="active">
              Payment
            </Link>
          </li>
          <li>
              <Link to="/forget-pass">Change password</Link>
          </li>
        </ul>
        <button className="b-logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {/* Main */}
      <div className="main">
        <h2 className="main-title">Payment</h2>

        <label className="cod-box">
          <input type="radio" defaultChecked />
          Cash on Delivery (COD)
        </label>

        <p className="only-text">Only Cash on Delivery is available.</p>

        <Link to="/products" className="btn-place">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
