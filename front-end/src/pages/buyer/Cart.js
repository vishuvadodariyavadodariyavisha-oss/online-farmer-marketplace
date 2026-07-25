import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/cartProvider";
import axios from "axios";
import "../../assets/styles/cart.css";

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, fetchCart } = useContext(CartContext);
  const [summary, setSummary] = useState({ subtotal: 0, tax: 0, total: 0 });

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id || user?.id;

  useEffect(() => {
    if (!userId) navigate("/login");
  }, [userId, navigate]);

  useEffect(() => {
    if (userId) fetchCart();
  }, [userId, fetchCart]);

  useEffect(() => {
    if (!cartItems) return;

    const subtotal = cartItems.reduce(
      (sum, p) => sum + (p.productId?.price || 0) * p.quantity,
      0
    );

  
    const total = subtotal;
    setSummary({ subtotal, total });
  }, [cartItems]);

  const handleQuantity = async (id, action) => {
    try {
      await axios.put(
        `http://localhost:5000/cart/updateCartItem/${id}`,
        { userId, action }
      );
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/cart/removeCartItem/${id}`,
        { data: { userId } }
      );
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="cart-container">
        <h1 className="cart-title">Your Shopping Cart</h1>

        {/* No Items */}
        {(!cartItems || cartItems.length === 0) && (
          <p style={{ textAlign: "center", padding: "20px" }}>
            No items in cart
          </p>
        )}

        {/* Layout Wrapper */}
        {cartItems?.length > 0 && (
          <div className="cart-layout">

            {/* LEFT SIDE TABLE */}
            <div className="table-box">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th>Remove</th>
                  </tr>
                </thead>

                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.productId._id}>
                      <td>
                        <img
                          src={`http://localhost:5000/upload/${item.productId.image}`}
                          alt={item.productId.pname}
                        />
                      </td>

                      <td className="product-name">{item.productId.pname}</td>

                      <td className="price">₹{item.productId.price}</td>

                      <td>
                        <div className="quantity-box">
                          <button
                            className="qty-btn"
                            onClick={() =>
                              handleQuantity(item.productId._id, "decrement")
                            }
                            disabled={item.quantity === 1}
                          >
                            -
                          </button>

                          <input
                            type="text"
                            className="qty-input"
                            value={item.quantity}
                            readOnly
                          />

                          <button
                            className="qty-btn"
                            onClick={() =>
                              handleQuantity(item.productId._id, "increment")
                            }
                          >
                            +
                          </button>
                        </div>
                      </td>

                      <td className="price">
                        ₹{item.productId.price * item.quantity}
                      </td>

                      <td>
                        <button
                          className="remove-btn"
                          onClick={() => handleRemove(item.productId._id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* RIGHT SIDE SUMMARY */}
            <div className="cart-summary">
              <h3>Cart Summary</h3>

              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{summary.subtotal}</span>
              </div>

              <div className="summary-row">
                <span>Tax (0%):</span>
                <span>₹0</span>
              </div>

              <div className="total">Total: ₹{summary.total}</div>

              <button
                className="checkout-btn"
                onClick={() => navigate("/order")}
              >
                Proceed to Checkout
              </button>
            </div>

          </div>
        )}
      </div>
    </>
  );
}
