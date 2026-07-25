import React, { useState, useEffect } from "react";
import "../../assets/styles/regi.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Registration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    location: "",
    role: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState({ text: "", type: "" });

  // ✅ Page-specific body style
  useEffect(() => {
    document.body.classList.add("registration-body");
    return () => document.body.classList.remove("registration-body");
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, contact, location, role, email, password, confirmPassword } = formData;

    if (!name || !contact || !location || !role || !email || !password || !confirmPassword)
      return setMessage({ text: "Please fill all fields", type: "error" });

    if (!/^\d{10}$/.test(contact))
      return setMessage({ text: "Contact number must be 10 digits", type: "error" });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
      return setMessage({ text: "Please enter a valid email", type: "error" });

    if (password.length < 6)
      return setMessage({ text: "Password must be at least 6 characters", type: "error" });

    if (password !== confirmPassword)
      return setMessage({ text: "Passwords do not match", type: "error" });

    try {
      const res = await axios.post("http://localhost:5000/registration/userRegister", formData);
      if (res.data.status === "SUCCESS") {
        setMessage({ text: "✅ Account created successfully!", type: "success" });
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage({
          text: res.data.message || "Registration failed",
          type: "error",
        });
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Server Error",
        type: "error",
      });
    }
  };

  return (
    <div className="regi-container">
      <div className="regi-card">
        <h1 className="regi-title">CREATE ACCOUNT</h1>

        <form onSubmit={handleSubmit}>
          <div className="regi-input-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />
            <span className="regi-icon">👤</span>
          </div>

          <div className="regi-input-group">
            <input
              type="text"
              name="contact"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={handleChange}
            />
            <span className="regi-icon">📞</span>
          </div>

          <div className="regi-input-group">
            <input
              type="text"
              name="location"
              placeholder="Your Location"
              value={formData.location}
              onChange={handleChange}
            />
            <span className="regi-icon">📍</span>
          </div>

          <div className="regi-role-group">
            <label className="regi-role-label">Select Role:</label>
            <div className="regi-role-options">
              <label className="regi-role-option">
                <input
                  type="radio"
                  name="role"
                  value="farmer"
                  checked={formData.role === "farmer"}
                  onChange={handleChange}
                />
                👨‍🌾 Farmer
              </label>
              <label className="regi-role-option">
                <input
                  type="radio"
                  name="role"
                  value="buyer"
                  checked={formData.role === "buyer"}
                  onChange={handleChange}
                />
                🛒 Buyer
              </label>
            </div>
          </div>

          <div className="regi-input-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />
            <span className="regi-icon">✉️</span>
          </div>

          <div className="regi-input-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            <span className="regi-icon">🔒</span>
          </div>

          <div className="regi-input-group">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <span className="regi-icon">👁️</span>
          </div>

          <div className="regi-terms">
            I agree all statements in{" "}
            <Link to="/terms" className="regi-terms-link">
              Terms of service
            </Link>
          </div>

          <button type="submit" className="regi-btn">
            Sign Up
          </button>
        </form>

        {message.text && (
          <div className={`regi-message ${message.type}`}>{message.text}</div>
        )}

        <div className="regi-login-link">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
}
