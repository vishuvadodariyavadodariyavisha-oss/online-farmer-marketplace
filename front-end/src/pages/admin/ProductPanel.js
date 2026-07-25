import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../../assets/styles/product-panel.css";

const ProductPanel = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/product/getProducts");
      setProducts(res.data.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Logout
  const handleLogout = () => {
    alert("You have been logged out.");
    navigate("/login");
  };

  // Delete product
  const handleDelete = async (_id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(
          `http://localhost:5000/product/deleteProductById/${_id}`
        );
        alert("Product deleted successfully!");
        fetchProducts(); // Refresh list
      } catch (err) {
        console.error("Error deleting product:", err);
      }
    }
  };

  // Filter products by search
  const filteredProducts = products.filter(
    (product) =>
      product.pname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div>
          <h2>Farmer Marketplace</h2>
          <ul>
            <li><Link to="/admin/Dashboard">Dashboard</Link></li>
            <li>
              <Link to="/admin">Users</Link>
            </li>
            <li>
              <Link to="/admin/product">Products</Link>
            </li>
            <li>
              <Link to="/admin/order">Orders</Link>
            </li>
            <li>
              <Link to="/admin/feedback">Feedback</Link>
            </li>
          </ul>
        </div>
        <button className="dlogout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main container */}
      <div className="ad-container">
        <div className="ad-header-admin">
          <h1>Product Management</h1>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name or category"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <table id="productTable">
          <thead>
            <tr>
              <th>Sr No.</th>
              <th>Image</th>
              <th>Product Name</th>
              <th>Price (₹)</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <tr key={product._id}>
                  <td>{index + 1}</td>
                  <td>
                    {product.image && (
                      <img
                        className="product-img"
                        src={`http://localhost:5000/upload/${product.image}`}
                        alt={product.pname}
                      />
                    )}
                  </td>
                  <td>{product.pname}</td>
                  <td>{product.price}</td>
                  <td>
                    <span
                      className={`badge ${product.category
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {product.category}
                    </span>
                  </td>
                  <td>
                    {product.remain_quantity === 0 ? (
                      <span className="out-of-stock">Out of Stock</span>
                    ) : (
                      <span className="available">Available</span>
                    )}
                  </td>
                  <td className="action-cell">
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductPanel;
