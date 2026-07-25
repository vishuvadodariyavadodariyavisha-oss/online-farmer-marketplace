import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../../assets/styles/feedback-panel.css";

function FeedbackPanel() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch feedbacks from backend
  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/feedback/getFeedback");
      // Map data to extract user name
      const mappedFeedbacks = res.data.data.map((f) => ({
        id: f._id,
        user: f.userId?.name || f.name || "Unknown",
        message: f.message || "",
      }));
      setFeedbacks(mappedFeedbacks);
    } catch (err) {
      console.error("Error fetching feedbacks:", err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleLogout = () => {
    alert("You have been logged out.");
    window.location.href = "/login";
  };

  const makeEditable = (index, field, value) => {
    const updated = [...feedbacks];
    updated[index][field] = value;
    setFeedbacks(updated);
  };

  // Filter feedbacks based on search input
  const filteredFeedbacks = feedbacks.filter(
    (f) =>
      f.user.toLowerCase().includes(search.toLowerCase()) ||
      f.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="feedback-panel-page">
      <button className="dlogout-btn" onClick={handleLogout}>Logout</button>

      <div className="dashboard">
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

        <div className="ad-container">
          <div className="ad-header-admin">
            <h1>Feedback Management</h1>
            <input
              type="text"
              className="search-input"
              placeholder="Search by user or message"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table id="feedbackTable">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {filteredFeedbacks.length > 0 ? (
                filteredFeedbacks.map((f, index) => (
                  <tr key={f.id}>
                    <td>{f.id}</td>
                    <td
                      className="editable"
                      contentEditable
                      suppressContentEditableWarning={true}
                      onBlur={(e) => makeEditable(index, "user", e.target.innerText)}
                    >
                      {f.user}
                    </td>
                    <td
                      className="editable"
                      contentEditable
                      suppressContentEditableWarning={true}
                      onBlur={(e) => makeEditable(index, "message", e.target.innerText)}
                    >
                      {f.message}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} style={{ textAlign: "center" }}>No feedback found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default FeedbackPanel;
