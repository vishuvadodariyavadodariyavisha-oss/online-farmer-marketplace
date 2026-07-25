import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../assets/styles/farmerOrders.css";

export default function FarmerOrders() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const farmerId = user?._id;

  useEffect(() => {
    if (!farmerId) return;

    axios
      .get(`http://localhost:5000/order/farmer/${farmerId}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Error fetching orders:", err));
  }, [farmerId]);

  return (
    <div className="farmer-orders">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🌿 Farmer Panel</div>
        <ul>
          <li><a href="/farmer/dashboard">Dashboard</a></li>
          <li><a href="/farmer/add-product">Add Product</a></li>
          <li><a href="/farmer/my-product">My Products</a></li>
          <li><a className="active" href="/farmer/order-list">Order List</a></li>

          <li>
            <a
              href="/login"
              onClick={() => {
                localStorage.removeItem("user");
                alert("Logged out successfully!");
              }}
            >
              Logout
            </a>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <div className="orders-container">
        <h2 className="title">📦 Farmer Orders</h2>

        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Buyer</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Product Price</th>
              <th>Total Amount</th>
              <th>City</th>
              <th>State</th>
              <th>Order Date</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) =>
                order.items.map((item, index) => (
                  <tr key={`${order._id}-${index}`}>
                    <td>{order._id}</td>
                    <td>{order.userId?.name}</td>
                    <td>{item.productId?.pname}</td>
                    <td>{item.qty}</td>
                    <td>₹{item.price}</td>
                    <td>₹{order.totalAmount}</td>
                    <td>{order.shippingAddress?.city}</td>
                    <td>{order.shippingAddress?.state}</td>
                    <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                  </tr>
                ))
              )
            ) : (
              <tr>
                <td colSpan="9" className="no-data">
                  No orders found for your products
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}
