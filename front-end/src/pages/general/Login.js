import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../../assets/styles/log.css";
import { useAuth } from "../../context/AuthContext"; // ✅ AuthContext import

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth(); // ✅ get login function from context

  const [formData, setFormData] = useState({ email: "", password: "" });

  // ✅ Add page-specific body class
  useEffect(() => {
    document.body.classList.add("log-body");
    return () => {
      document.body.classList.remove("log-body");
    };
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password.trim();

    if (!email || !password) {
      window.alert("Please fill all fields");
      return;
    }

    try {
      // --- Admin Login ---
      try {
        const adminRes = await axios.post(
          "http://localhost:5000/api/admin/loginAdmin",
          { email, password }
        );

        if (adminRes.data.success) {
          const adminUser = { id: "admin", role: "admin", email };

          localStorage.setItem(
            "authToken",
            adminRes.data.token || "admintoken123"
          );
          localStorage.setItem("userRole", JSON.stringify("admin"));
          localStorage.setItem("user", JSON.stringify(adminUser));

          login(adminUser); // ✅ update context

          window.alert("Admin Login Successful!");
          navigate("/admin/Dashboard", { replace: true });
          return;
        }
      } catch {
        console.log("Admin login failed, trying user login...");
      }

      // --- User Login (Farmer / Buyer) ---
      const userRes = await axios.post(
        "http://localhost:5000/registration/userLogin",
        { email, password }
      );

      if (userRes.data.status?.toLowerCase() === "success") {
        const role = userRes.data.data.role.toLowerCase();

        localStorage.setItem(
          "authToken",
          userRes.data.token || "usertoken123"
        );
        localStorage.setItem("userRole", JSON.stringify(role));
        localStorage.setItem("user", JSON.stringify(userRes.data.data));

        login(userRes.data.data); // ✅ update context

        window.alert("Login Successful!");
        if (role === "farmer") navigate("/farmer/dashboard", { replace: true });
        else if (role === "buyer") navigate("/products", { replace: true });
      } else {
        window.alert(userRes.data.message || "Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      window.alert(err.response?.data?.message || "Server Error");
    }
  };

  return (
    <>
      <div className="log-overlay"></div>

      <div className="log-box">
        <button className="log-close-btn">&times;</button>
        <h2 className="log-title">LOG IN PLEASE</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="log-email" className="log-label">E-mail</label>
          <input
            type="email"
            id="log-email"
            name="email"
            className="log-input"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="log-password" className="log-label">Password</label>
          <input
            type="password"
            id="log-password"
            name="password"
            className="log-input"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <div className="log-buttons">
            <button type="submit" className="log-login-btn">
              LOGIN
            </button>
            <button type="button" className="log-cancel-btn" onClick={() => navigate("/")}>
              CANCEL
            </button>
          </div>

          <Link to="/forget-pass" className="log-forgot">
            Forgot your password?
          </Link>
        </form>

        <div className="log-footer-bar">
          Not a Member Yet? <Link to="/register">Join with Email →</Link>
        </div>
      </div>
    </>
  );
}
