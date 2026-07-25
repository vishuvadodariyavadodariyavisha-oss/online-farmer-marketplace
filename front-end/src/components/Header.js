import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../assets/styles/header-footer.css";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userRole");
    setIsLoggedIn(false);
  };

  return (
    <header className="navbar">
      <div className="logo">
        FARMER<span style={{ color: "black" }}> MARKET-PLACE</span>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Product</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/contactus">Contact Us</Link>
        <Link to="/about">About Us</Link>
        <Link to="/buyer-profile">Profile</Link>
      </nav>

      <div className="auth-buttons">
        {isLoggedIn ? (
          <>
            {/* SIMPLE PROFILE ICON – NO INSTALL NEEDED */}
            <Link to="/profile" className="profile-btn">
              <span style={{ fontSize: "26px", marginRight: "15px" }}>👤</span>
            </Link>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/register" className="signup-btn">Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
}
