import React, { Component } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/styles/home.css";

class Home extends Component {
  render() {
    // const { navigate } = this.props;

    return (
      <div>
        {/* 🌿 Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h1 style={{ color: "white" }}>Agriculture & Organic Food</h1>
            <p>
              “Bringing Nature’s Best — Fresh, Pure, and 100% Organic,
              Sustainably Grown by Farmers and Delivered Straight from Our
              Fields to Your Family. Eat Clean, Live Green — Because Nature
              Knows Best.”
            </p>
          </div>
        </section>

        {/* 🌿 Features Bar */}
        <div className="features-bar">
          <div className="feature-item">
            <div className="feature-icon">🚜</div>
            <h3>
              We're using a new
              <br />
              technology
            </h3>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🌱</div>
            <h3>
              Good in smart
              <br />
              organic services
            </h3>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🏆</div>
            <h3>
              Best and high quality
              <br />
              standard
            </h3>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🍃</div>
            <h3>
              100% Natural
              <br />
              healthy product
            </h3>
          </div>
        </div>

        {/* 🌿 Intro Section */}
        <section className="intro">
          <h2>We Created Awesome Agriculture Theme</h2>
          <p>Fresh ideas, modern design, and a natural touch.</p>
        </section>

        {/* 🌿 Category Section */}
        {/* <section className="category-section">
          <div className="section-header">
            <h2>Category</h2>
          </div>

          <div className="category-grid">

            <div
              className="category-card"
              onClick={() => navigate("/product?category=Vegetable")}
            >
              <div className="category-icon">🥬</div>
              <h3>Vegetables</h3>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/product?category=Fruit")}
            >
              <div className="category-icon">🍎</div>
              <h3>Fruits</h3>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/product?category=Oil Seed")}
            >
              <div className="category-icon">🌻</div>
              <h3>Oilseeds</h3>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/product?category=Grain")}
            >
              <div className="category-icon">🌾</div>
              <h3>Grains</h3>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/product?category=Legume")}
            >
              <div className="category-icon">🫘</div>
              <h3>Legumes</h3>
            </div>

          </div>
        </section> */}
      </div>
    );
  }
}

// ⭐ Wrapper to inject navigate into class component
export default function HomeWrapper() {
  const navigate = useNavigate();
  return <Home navigate={navigate} />;
}
