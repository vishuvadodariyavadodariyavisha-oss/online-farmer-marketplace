import React, { useState, useEffect, useContext } from "react";
import "../../assets/styles/pdetail.css";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../../context/cartProvider";

export default function Pdetail() {
  const { id } = useParams(); // get product id from URL
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const { fetchCart } = useContext(CartContext);

  // ✅ Get logged-in userId from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id || user?.id;

  // ✅ Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/product/getProductById/${id}`
        );

        const prod = res.data.data; // ✅ backend always returns in "data"

        if (!prod) {
          alert("❌ Product not found!");
          navigate("/");
        } else {
          setProduct(prod); // ✅ no need Array.isArray()
        }
      } catch (err) {
        console.error("Error fetching product:", err);
        alert("⚠️ Failed to fetch product details!");
        navigate("/");
      }
    };
    fetchProduct();
  }, [id, navigate]);

  // ✅ Add product to cart via backend
  const handleAddToCart = async () => {
    if (!userId) {
      navigate("/login"); // redirect if not logged in
      return;
    }

    try {
      await axios.post("http://localhost:5000/cart/addToCart", {
        userId,
        productId: product._id,
        quantity,
      });

      await fetchCart(); // refresh global cart
      alert("✅ Added to cart!");
    } catch (err) {
      console.error(err);
      alert("⚠️ Failed to add product to cart!");
    }
  };

  // ✅ Order Now → add to cart + redirect to checkout
const handleOrderNow = async () => {
  if (!userId) {
    navigate("/login"); // agar login nahi hai to login page bhej do
    return;
  }

  try {
    await axios.post("http://localhost:5000/cart/addToCart", {
      userId,
      productId: product._id,
      quantity,
    });

    await fetchCart(); // global cart refresh

    // ✅ ab direct checkout page par redirect
    navigate("/Order");
  } catch (err) {
    console.error(err);
    alert("⚠️ Failed to place order!");
  }
};


  if (!product) return null; // prevent rendering before fetch

  return (
    <div className="pdetail-container">
      <div className="image-section">
        <img
          src={`http://localhost:5000/upload/${product.image}`}
          alt={product.pname}
        />
      </div>

      <div className="details-section">
        <h1>{product.pname}</h1>
        <div className="price">₹{product.price}</div>
        <div className="description">{product.description}</div>

        <label htmlFor="qty">Quantity:</label>
        <input
          type="number"
          id="qty"
          value={quantity}
          min="1"
          max={product.remain_quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />

        <div className="buttons">
          <button
            className="add-to-cart"
            onClick={handleAddToCart}
            disabled={product.remain_quantity === 0}
          >
            {product.remain_quantity === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
          <button
            className="buy-now"
            onClick={handleOrderNow}
            disabled={product.remain_quantity === 0}
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}
