import axios from "axios";
import React, { useState } from "react";
import "../../assets/styles/contact.css";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    rating: "",
  });

  const [showMessage, setShowMessage] = useState(false);

  // ✅ Get logged-in userId from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id || user?.id;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("⚠️ Please login to submit feedback.");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/feedback/addFeedback",
        {
          ...formData,
          userId, // ✅ send userId with feedback
        }
      );

      if (res.data.success) {
        setShowMessage(true);
        alert("✅ Feedback submitted successfully!"); // <-- Success alert

        // clear only text fields (keep rating if needed)
        setFormData((prev) => ({
          ...prev,
          name: "",
          email: "",
          message: "",
        }));

        setTimeout(() => setShowMessage(false), 5000);
      }
    } catch (err) {
      console.error("Error submitting feedback:", err);
      alert("❌ Something went wrong! Please try again.");
    }
  };

  return (
    <div className="feedback-page">
      <div className="container">
        {/* Left Side */}
        <div className="left">
          <h2>Contact Us</h2>
          <p>
            Whether you have questions about our services, need support, or want
            to share your feedback, our dedicated team is here to assist you
            every step of the way.
          </p>

          <div className="contact-info">
            <div className="info-box">
              📧 <span>Email: svpatel@gmail.com</span>
            </div>
            <div className="info-box">
              🌐 <span>Website: svpatel.com</span>
            </div>
            <div className="info-box">
              📞 <span>Phone: +123-456-7890</span>
            </div>
            <div className="info-box">
              📍 <span>Location: Surat</span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="right">
          <h2>Feedback</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {/* Rating */}
            <div className="form-group">
              <label>Rate Us</label>
              <div className="rating">
                {[1, 2, 3, 4, 5].map((num) => (
                  <React.Fragment key={num}>
                    <input
                      type="radio"
                      id={`star${num}`}
                      name="rating"
                      value={num}
                      checked={formData.rating === String(num)}
                      onChange={handleChange}
                    />
                    <label htmlFor={`star${num}`}>&#9733;</label>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </form>

          {/* Message box will render only when showMessage === true */}
          {showMessage && (
            <div id="messageBox" className="message-box">
              ✅ Thank you! Your message has been submitted.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
