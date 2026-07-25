import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../assets/styles/myproduct.css";

export default function Myproduct() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id || user?.id;

  // const handleLogout = () => {
  //   localStorage.removeItem("user");
  //   alert(" Logged out successfully!");
  //   navigate("/login");
  // };

  const fetchProducts = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/product/getProducts");
      const myProducts = res.data.data.filter(
        (product) => String(product.userId) === String(userId)
      );
      setProducts(myProducts);
    } catch (err) {
      console.error("Error fetching:", err);
      alert("Failed to fetch products.");
    }
  }, [userId]);

  useEffect(() => {
    if (!userId || user?.role !== "farmer") navigate("/login");
    else fetchProducts();
  }, [userId, user, fetchProducts, navigate]);

  const handleDelete = async (_id) => {
    if (window.confirm("Delete this product?")) {
      try {
        await axios.delete(
          `http://localhost:5000/product/deleteProductById/${_id}`
        );
        alert("Product deleted successfully!");
        fetchProducts();
      } catch (err) {
        console.error(err);
        alert("Delete failed.");
      }
    }
  };

  const handleUpdate = async (_id) => {
    try {
      await axios.put(
        `http://localhost:5000/product/updateProductById/${_id}`,
        {
          pname: editingProduct?.pname,
          quantity: editingProduct?.quantity,
          price: editingProduct?.price,
        }
      );
      alert("Updated successfully!");
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Update failed.");
    }
  };

  return (
    <div className="product-body">
      {/* 🌿 Farmer Navbar */}
      <nav className="navbar">
        <div className="logo">🌿 Farmer Panel</div>
        <ul>
          <li>
            <a href="/farmer/dashboard">Dashboard</a>
          </li>
          <li>
            <a href="/farmer/add-product">Add Product</a>
          </li>
          <li>
            <a className="active" href="/farmer/my-product">
              My Product
            </a>
          </li>
          <li>
            <a href="/farmer/order-list">Order List</a>
          </li>
           <li>
            <a
              href="/login"
              onClick={() => {
                localStorage.removeItem("user");
                alert("👋 Logged out successfully!");
              }}
            >
              Logout
            </a>
          </li>
        </ul>
      </nav>

      {/* 🌿 Header */}
      <div className="page-header">
        <h2 className="mh2">My Products</h2>
        <p className="myp">View, edit, or delete your listed crops here.</p>
      </div>

      {/* 🌿 Table */}
      <table className="mytbl">
        <thead>
          <tr>
            <th>Image</th>
            <th>Product Name</th>
            <th>Total Qty</th>
            <th>Remaining Qty</th>
            <th>Price</th>
            <th>Category</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <tr
                key={product._id}
                className={
                  editingProduct?._id === product._id ? "editing-row" : ""
                }
              >
                <td>
                  {product.image && (
                    <img
                      src={`http://localhost:5000/upload/${product.image}`}
                      className="mypimg"
                      alt={product.pname}
                    />
                  )}
                </td>

                <td>
                  {editingProduct?._id === product._id ? (
                    <input
                      type="text"
                      value={editingProduct?.pname || ""}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          pname: e.target.value,
                        })
                      }
                    />
                  ) : (
                    product.pname
                  )}
                </td>

                <td>
                  {editingProduct?._id === product._id ? (
                    <input
                      type="number"
                      value={editingProduct?.quantity || ""}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          quantity: e.target.value,
                        })
                      }
                    />
                  ) : (
                    product.quantity
                  )}
                </td>

                <td>{product.remain_quantity ?? "-"}</td>

                <td>
                  {editingProduct?._id === product._id ? (
                    <input
                      type="number"
                      value={editingProduct?.price || ""}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          price: e.target.value,
                        })
                      }
                    />
                  ) : (
                    `₹${product.price}`
                  )}
                </td>

                <td>{product.category}</td>

                <td className="desc-cell">{product.description}</td>

                <td>
                  {editingProduct?._id === product._id ? (
                    <>
                      <button
                        className="btn save-btn"
                        onClick={() => handleUpdate(product._id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn cancel-btn"
                        onClick={() => setEditingProduct(null)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn edit-btn"
                        onClick={() => setEditingProduct({ ...product })}
                      >
                        Edit
                      </button>
                      <button
                        className="btn delete-btn"
                        onClick={() => handleDelete(product._id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
