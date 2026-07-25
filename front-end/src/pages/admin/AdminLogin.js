import React from "react";
import "../../assets/styles/AdminLogin.css";

export default function AdminLogin() {
  return (
    <div className="container">
      <h2 className="title">Admin Login</h2>
      <p className="subtitle">Access your admin dashboard</p>

      <form action="admin-dash.html">
        <label>Email</label>
        <input type="email" placeholder="Enter admin email" required />

        <label>Password</label>
        <input type="password" placeholder="Enter password" required />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
