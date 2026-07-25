import React, { useState } from "react";
import "../../assets/styles/forget-pass.css"; // ✅ CSS file

const ForgetPass = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 5000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newPassword.trim() === "") {
      showMessage("Please enter a new password.", "error");
      return;
    }

    if (newPassword.length < 6) {
      showMessage("Password must be at least 6 characters long.", "error");
      return;
    }

    if (newPassword !== confirmPassword) {
      showMessage("Passwords do not match. Please try again.", "error");
      return;
    }

    showMessage("Password has been reset successfully! Redirecting...", "success");

    // Example redirect (you can uncomment if needed)
    // setTimeout(() => navigate("/login"), 2000);

    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="forget-pass-body">
      <div className="forget-pass-container">
        <div className="forget-pass-lock-icon">🔒</div>
        <h1 className="forget-pass-title">Reset Your Password</h1>
        <p className="forget-pass-text">
          Enter your new password below to reset your account password.
        </p>

        <form className="forget-pass-form" onSubmit={handleSubmit}>
          <div className="forget-pass-input-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="password"
              id="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
            />
          </div>

          <div className="forget-pass-input-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
            />
          </div>

          <button type="submit" className="forget-pass-btn">
            Reset Password
          </button>
        </form>

        {message.text && (
          <div className={`forget-pass-message forget-pass-${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="forget-pass-back-link">
          <a href="/login">← Back to Login</a>
        </div>
      </div>
    </div>
  );
};

export default ForgetPass;
