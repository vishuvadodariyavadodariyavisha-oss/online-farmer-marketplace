import React, { createContext, useState, useContext } from "react";
import axios from "axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user?._id || user?.id;
    if (!userId) return setCartItems([]);
    try {
      const res = await axios.get(`http://localhost:5000/cart/getUserCart/${userId}`);
      setCartItems(res.data.products || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

// ✅ Add this custom hook
export const useCart = () => useContext(CartContext);
