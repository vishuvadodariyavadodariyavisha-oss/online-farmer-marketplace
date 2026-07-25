import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // adjust path if needed
import "../../assets/styles/admin.css";

const Admin = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); // get logged-in user

  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  // Redirect if not logged in or role is not admin
  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login");
    }
  }, [user, navigate]);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/registration/getUsers");
      setUsers(res.data.data || []);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  // Delete
  const handleDelete = async (_id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:5000/api/registration/deleteUserById/${_id}`);
        alert("User deleted successfully!");
        fetchUsers();
      } catch (err) {
        console.error("Error deleting user:", err);
      }
    }
  };

  // Update
  const handleUpdate = async (_id) => {
    try {
      await axios.put(`http://localhost:5000/api/registration/updateUserById/${_id}`, {
        name: editingUser.name,
        email: editingUser.email,
      });
      alert("User updated successfully!");
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  // Search filter
  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="admin-page">
      {/* Logout Button */}
      <button className="dlogout-btn" onClick={handleLogout}>Logout</button>

      <div className="dashboard">
        {/* Sidebar */}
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

        {/* Main Content */}
        <div className="ad-container">
          <div className="ad-header-admin">
            <h1>User Management</h1>
            <input
              type="text"
              className="search-input"
              placeholder="Search by name or email"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Table */}
          <table className="users-table">
            <thead>
              <tr>
                <th>Sr No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>
                      {editingUser?._id === user._id ? (
                        <input
                          type="text"
                          value={editingUser.name}
                          onChange={(e) =>
                            setEditingUser({ ...editingUser, name: e.target.value })
                          }
                        />
                      ) : (
                        user.name
                      )}
                    </td>
                    <td>
                      {editingUser?._id === user._id ? (
                        <input
                          type="email"
                          value={editingUser.email}
                          onChange={(e) =>
                            setEditingUser({ ...editingUser, email: e.target.value })
                          }
                        />
                      ) : (
                        user.email
                      )}
                    </td>
                    <td>
                      {/* Role is now read-only */}
                      <span className={`badge ${user.role}`}>{user.role}</span>
                    </td>
                    <td>
                      {editingUser?._id === user._id ? (
                        <>
                          <button className="save-btn" onClick={() => handleUpdate(user._id)}>Save</button>
                          <button className="cancel-btn" onClick={() => setEditingUser(null)}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button className="edit-btn" onClick={() => setEditingUser({ ...user })}>Edit</button>
                          <button className="delete-btn" onClick={() => handleDelete(user._id)}>Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>No users found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
