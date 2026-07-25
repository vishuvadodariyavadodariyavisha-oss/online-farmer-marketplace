import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";      // <-- FIXED
import "../../assets/styles/buyer-profile.css";

export default function BuyerProfile() {
  const [user, setUser] = useState(null);

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const userId = storedUser?._id;

  const handleLogout = () => {
     localStorage.removeItem("user");  
    alert("You have been logged out.");
    window.location.href = "/home";
  };

  useEffect(() => {
    if (userId) {
      axios
        .get(`http://localhost:5000/api/admin/usersById/${userId}`)
        .then((res) => setUser(res.data.data))
        .catch((err) => console.log("Error:", err));
    }
  }, [userId]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="profile-info">
          <div className="profile-circle">{user.name.charAt(0)}</div>
          <div className="profile-name">{user.name}</div>
        </div>

        <ul>
          <li>
            <Link to="/buyer-profile" className="active">My Account</Link>
          </li>
          <li>
            <Link to="/buyer-order">My Orders</Link>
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

      {/* Main Content */}
      <div className="main">
        <h2 className="main-title">Personal Information</h2>

        <div className="info-box">Name: {user.name}</div>
        <div className="info-box">Email: {user.email}</div>
        <div className="info-box">Contact: {user.contact}</div>
        <div className="info-box">Location: {user.location}</div>
        <div className="info-box">Role: {user.role}</div>
      </div>
    </div>
  );
}
