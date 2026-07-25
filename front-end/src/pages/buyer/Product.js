import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "../../assets/styles/product.css";
import { CartContext } from "../../context/cartProvider";

function Product() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const { fetchCart } = useContext(CartContext);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id || user?.id;

  // Read category from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get("category");

    if (cat) setSelectedCategory(cat);
  }, [location.search]);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/product/getProducts");
      setProducts(res.data.product || res.data.data || []);
    } catch (err) {
      console.error("Product fetch error:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter
  const filteredProducts = selectedCategory
    ? products.filter(
        (p) =>
          p.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    : products;

  // Add to cart
  const handleAddToCart = async (product) => {
    if (!userId) return navigate("/login");

    try {
      await axios.post("http://localhost:5000/cart/addToCart", {
        userId,
        productId: product._id,
        quantity: 1,
      });

      await fetchCart();
      alert("Added to cart!");
    } catch (err) {
      console.log(err);
      alert("Failed to add to cart");
    }
  };

  // Sidebar click + update URL
  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    navigate(`/products?category=${cat}`);
  };

  return (
    <main className="bp-main-content">
      
      {/* Sidebar */}
      <aside className="bp-sidebar">
        <div className="bp-sidebar-header">Categories</div>

        <ul className="bp-sidebar-menu">
          {["Vegetable", "Fruit", "Grain", "Legume", "Oilseed"].map((cat) => (
            <li
              key={cat}
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}s
            </li>
          ))}

          <li
            className={selectedCategory === "" ? "active" : ""}
            onClick={() => {
              setSelectedCategory("");
              navigate("/products");
            }}
          >
            All Products
          </li>
        </ul>
      </aside>

      {/* Product Listing */}
      <section className="bp-product-listing">
        <div className="bp-product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="bp-product-card" key={product._id}>
                <img
                  className="bp-img"
                  src={`http://localhost:5000/upload/${product.image}`}
                  alt={product.pname}
                />

                <div className="product-name">
                  <p>
                    <Link
                      to={`/product/${product._id}`}
                      style={{ color: "black", textDecoration: "none" }}
                    >
                      {product.pname}
                    </Link>
                  </p>
                  <p>₹ {product.price} / {product.remain_quantity}kg</p>
                </div>

                <div className="bp-button">
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={product.remain_quantity === 0}
                  >
                    {product.remain_quantity === 0
                      ? "Out of Stock"
                      : "Add to Cart"}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", width: "100%" }}>
              No products available
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Product;
  