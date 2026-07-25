import React from "react";
import { Link } from "react-router-dom";
import ".../../assets/styles/buyer-profile-return.css"; // <-- apni CSS file ka path yaha add karo

export default function BuyerReturn() {
  return (
    <div className="container">
      
      {/* Sidebar */}
      <div className="sidebar">
        <div className="profile-info">
          <div className="profile-circle">A</div>
          <div className="profile-name">Amit Patel</div>
        </div>

        <ul>
          <li>
            <Link to="/buyer-profile">My Account</Link>
          </li>
          <li>
            <Link to="/buyer-orders">My Orders</Link>
          </li>
          <li className="active">
            <Link to="/buyer-return" className="active">Returns & Cancel</Link>
          </li>
          <li>
            <Link to="/buyer-payment">Payment</Link>
          </li>
        </ul>

        <button className="logout-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="white" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </div>

      {/* Main */}
      <div className="main">
        <h2 className="main-title">Returns & Cancellation</h2>

        <div className="no-orders">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/7486/7486742.png" 
            alt="No orders" 
          />
          <p>You don’t have any return or cancellation history yet.</p>

          <Link to="/products" className="btn-shop">
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}
