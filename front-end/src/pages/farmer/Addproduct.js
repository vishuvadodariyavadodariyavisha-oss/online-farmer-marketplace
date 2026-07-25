import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 🔹 removed Link
import axios from "axios";
import "../../assets/styles/addproduct.css";

export default function Addproduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    pname: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    image: null,
  });

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id || user?.id;

  useEffect(() => {
    if (!userId || user?.role !== "farmer") {
      navigate("/login");
    }
  }, [userId, user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!user || !user._id) {
        alert(" Please login first!");
        navigate("/login");
        return;
      }

      const data = new FormData();
      data.append("pname", formData.pname);
      data.append("category", formData.category);
      data.append("price", formData.price);
      data.append("quantity", formData.quantity);
      data.append("description", formData.description);
      data.append("image", formData.image);
      data.append("userId", user._id);

      await axios.post("http://localhost:5000/product/addProduct", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(" Product added successfully!");
      setFormData({
        pname: "",
        category: "",
        price: "",
        quantity: "",
        description: "",
        image: null,
      });
      document.getElementById("addProductForm").reset();
    } catch (error) {
      console.error(" Error adding product:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="farmer-add">
      {/* 🌿 Navbar */}
      <nav className="navbar">
        <div className="logo">🌿 Farmer Panel</div>
        <ul>
          <li><a href="/farmer/dashboard">Dashboard</a></li>
          <li><a href="/farmer/add-product">Add Product</a></li>
          <li><a href="/farmer/my-product">My Products</a></li>
          <li><a href="/farmer/order-list">Order List</a></li>
          <li><a href="/login" onClick={() => { localStorage.removeItem("user"); alert(" Logged out successfully!"); }}>Logout</a></li>
        </ul>
      </nav>

      <div className="form-container">
        <h2>Add New Product</h2>
        <p className="subtitle">
          Fill in the details below to list your fresh farm produce.
        </p>

        <form id="addProductForm" onSubmit={handleSubmit}>
          <label htmlFor="pname" className="addplabel">
            Product Name
          </label>
          <input
            type="text"
            id="pname"
            name="pname"
            value={formData.pname}
            onChange={handleChange}
            required
          />

          <label htmlFor="category" className="addplabel">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="vegetable">Vegetable</option>
            <option value="fruit">Fruit</option>
            <option value="oil seed">Oil Seed</option>
            <option value="grain">Grain</option>
            <option value="legume">Legume</option>
          </select>

          <label htmlFor="price" className="addplabel">
            Price (₹/kg)
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <label htmlFor="quantity" className="addplabel">
            Quantity (kg)
          </label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />

          <label htmlFor="image" className="addplabel">
            Upload Image
          </label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
            required
          />

          <label htmlFor="description" className="addplabel">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows="3"
            placeholder="Short description of your product..."
            value={formData.description}
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="submit-btn">
            Add Product
          </button>
        </form>

        <button
          onClick={() => navigate("/farmer/my-product")}
          className="myproduct-btn"
        >
          View My Products
        </button>
      </div>
    </div>
  );
}
