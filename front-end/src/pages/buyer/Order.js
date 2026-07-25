import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/cartProvider";
import axios from "axios";
import "../../assets/styles/Order.css";

const cities = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore"],
  "Arunachal Pradesh": ["Itanagar", "Tawang", "Pasighat"],
  Assam: ["Guwahati", "Silchar", "Dibrugarh"],
  Bihar: ["Patna", "Gaya", "Bhagalpur"],
  Chhattisgarh: ["Raipur", "Bhilai", "Bilaspur"],
  Goa: ["Panaji", "Margao", "Vasco da Gama"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar"],
  Haryana: ["Gurgaon", "Faridabad", "Panipat", "Ambala"],
  "Himachal Pradesh": ["Shimla", "Mandi", "Dharamshala"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad"],
  Karnataka: ["Bengaluru", "Mysuru", "Hubli", "Mangalore"],
  Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik"],
  Manipur: ["Imphal"],
  Meghalaya: ["Shillong"],
  Mizoram: ["Aizawl"],
  Nagaland: ["Kohima", "Dimapur"],
  Odisha: ["Bhubaneswar", "Cuttack", "Rourkela"],
  Punjab: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
  Sikkim: ["Gangtok"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
  Telangana: ["Hyderabad", "Warangal", "Nizamabad"],
  Tripura: ["Agartala"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Noida"],
  Uttarakhand: ["Dehradun", "Haridwar", "Nainital"],
  "West Bengal": ["Kolkata", "Asansol", "Durgapur", "Siliguri"],
  "Andaman and Nicobar Islands": ["Port Blair"],
  Chandigarh: ["Chandigarh"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Silvassa"],
  Delhi: ["New Delhi", "Dwarka", "Rohini"],
  Ladakh: ["Leh", "Kargil"],
  Lakshadweep: ["Kavaratti"],
  "Jammu and Kashmir": ["Srinagar", "Jammu"],
};

function Order() {
  const navigate = useNavigate();
  const { cartItems, fetchCart } = useCart();
  const [loading, setLoading] = useState(true);

  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [billing, setBilling] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  useEffect(() => {
    const loadCart = async () => {
      await fetchCart();
      setLoading(false);
    };
    loadCart();
  }, [fetchCart]);

  // ✅ Subtotal / Total calculation
  const subtotal = cartItems.reduce(
    (acc, item) => acc + (item.productId?.price || 0) * (item.quantity || 0),
    0
  );
  const total = subtotal;

  const handleInputChange = (e) => {
    setBilling({ ...billing, [e.target.name]: e.target.value });
  };

  // ✅ Fixed handlePlaceOrder
  const handlePlaceOrder = async () => {
    if (total <= 0) return alert("Cart is empty. Cannot place order.");

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Please login first.");

    if (!billing.fullName || !billing.phone || !billing.address || !state || !city) {
      return alert("Please fill all required fields.");
    }

    try {
      // ✅ Order data matches backend schema
      const orderData = {
        userId: user._id,
        items: cartItems.map((item) => ({
          productId: item.productId._id,
          qty: item.quantity,
          price: item.productId.price,
        })),
        totalAmount: total,
        shippingAddress: {
          city: city,
          state: state,
        },
        billing,
        paymentMethod: "Cash on Delivery",
      };

      // ✅ Place order & get response
      const res = await axios.post("http://localhost:5000/order/placeOrder", orderData);

      if (res.status === 201) {
        alert("✅ Order placed successfully!");
        navigate("/thankyou");
      }
    } catch (err) {
      console.error("Error placing order:", err.response?.data || err.message);
      alert("Failed to place order. Try again.");
    }
  };

  if (loading) return <p>Loading cart...</p>;

  return (
    <div className="op">
      <h1>Checkout</h1>

      {/* Shopping Cart */}
      <div className="order-section">
        <h2>Shopping Cart</h2>
        <table className="otbl">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.productId._id}>
                <td>
                  <img
                    src={`http://localhost:5000/upload/${item.productId.image}`}
                    alt={item.productId.pname}
                    width={50}
                  />
                </td>
                <td>{item.productId.pname}</td>
                <td>₹{(item.productId.price || 0).toFixed(2)}</td>
                <td>{item.quantity}</td>
                <td>
                  ₹{((item.productId.price || 0) * (item.quantity || 0)).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Shipping + Summary */}
      <div className="flex-container">
        <div className="flex-item section">
          <h2>Estimate Shipping</h2>
          <div className="input-group">
            <label>State</label>
            <select
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                setCity("");
              }}
            >
              <option value="">-- Select State --</option>
              {Object.keys(cities).map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>City</label>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">-- Select City --</option>
              {state &&
                cities[state]?.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div className="flex-item section order-summary">
          <h2>Order Summary</h2>
          <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
          <p>Total: ₹{total.toFixed(2)}</p>
          <p>Payment: Cash on Delivery</p>
        </div>
      </div>

      {/* Billing Details */}
      <div className="order-section">
        <h2>Billing Details</h2>
        <div className="input-group">
          <label>Full Name*</label>
          <input
            type="text"
            name="fullName"
            value={billing.fullName}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={billing.email}
            onChange={handleInputChange}
          />
        </div>
        <div className="input-group">
          <label>Phone No*</label>
          <input
            type="tel"
            name="phone"
            value={billing.phone}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="input-group">
          <label>Address*</label>
          <input
            type="text"
            name="address"
            value={billing.address}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="input-group">
          <label>Order Notes</label>
          <textarea
            name="notes"
            rows="3"
            value={billing.notes}
            onChange={handleInputChange}
            placeholder="Any notes for delivery..."
          />
        </div>

        <div className="order-section" style={{ textAlign: "center" }}>
          <button className="order-btn" onClick={handlePlaceOrder}>
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  );
}

export default Order;
