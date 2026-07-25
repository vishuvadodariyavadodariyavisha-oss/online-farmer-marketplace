  import React from "react";
  import { Routes, Route, useLocation } from "react-router-dom";

  import Header from "./components/Header";
  import Footer from "./components/Footer";
  import ProtectedRoute from "./components/ProtectedRoute";

  // Public Pages
  import Home from "./pages/buyer/Home";
  import Product from "./pages/buyer/Product";
  import Pdetail from "./pages/buyer/Pdetail";
  import AboutUs from "./pages/general/Aboutus";
  import Login from "./pages/general/Login";
  import ForgetPass from "./pages/general/ForgetPass";
  import Registration from "./pages/general/Registration";
  import ContactUs from "./pages/general/Contact";

  // Buyer Pages
  import BuyerProfile from "./pages/buyer/profile";
  import BuyerOrders from "./pages/buyer/p-order";
  import BuyerPayment from "./pages/buyer/payment"
  import Cart from "./pages/buyer/Cart";
  import Order from "./pages/buyer/Order";
  import Thankyou from "./pages/buyer/Thankyou";


  // Farmer Pages
  import FarmerDashboard from "./pages/farmer/Farmerdashboard";
  import AddProduct from "./pages/farmer/Addproduct";
  import MyProduct from "./pages/farmer/Myproduct";
  import FarmerOrders from "./pages/farmer/FarmerOrder";
  // Admin Pages
  import Admin from "./pages/admin/Admin";
  import ProductPanel from "./pages/admin/ProductPanel";
  import OrderPanel from "./pages/admin/OrderPanel";
  import FeedbackPanel from "./pages/admin/FeedbackPanel";
  import Dashboard from "./pages/admin/Dashboard";

  export default function AppRoutes() {
    const location = useLocation();

    // Pages where Header/Footer should not appear
    const noHeaderFooterPages = [
      "/login",
      "/register",
      "/thankyou",
      "/farmer/dashboard",
      "/farmer/add-product",
      "/farmer/my-product",
      "/farmer/order-list",
      "/admin",
      "/admin/product",
      "/admin/order",
      "/admin/feedback"
    ];

    const hideLayout = noHeaderFooterPages.some((path) =>
      location.pathname.startsWith(path)
    );

    return (
      <>
        {!hideLayout && <Header />}

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<Product />} />
          <Route path="/product/:id" element={<Pdetail />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forget-pass" element={<ForgetPass />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/Pdetail/:id" element={<Pdetail />} />


          {/* Buyer Routes */}
          <Route
            path="/buyer-profile"
            element={
              <ProtectedRoute allowedRoles={["buyer"]}>
                <BuyerProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer-order"
            element={
              <ProtectedRoute allowedRoles={["buyer"]}>
                <BuyerOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/buyer-payment"
            element={
              <ProtectedRoute allowedRoles={["buyer"]}>
                <BuyerPayment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute allowedRoles={["buyer"]}>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order"
            element={
              <ProtectedRoute allowedRoles={["buyer"]}>
                <Order />
              </ProtectedRoute>
            }
          />
          <Route
            path="/thankyou"
            element={
              <ProtectedRoute allowedRoles={["buyer"]}>
                <Thankyou />
              </ProtectedRoute>
            }
          />

          {/* Farmer Routes */}
          <Route
            path="/farmer/dashboard"
            element={
              <ProtectedRoute allowedRoles={["farmer"]}>
                <FarmerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/farmer/add-product"
            element={
              <ProtectedRoute allowedRoles={["farmer"]}>
                <AddProduct />
              </ProtectedRoute>
            }
          />
          <Route
            path="/farmer/my-product"
            element={
              <ProtectedRoute allowedRoles={["farmer"]}>
                <MyProduct />
              </ProtectedRoute>
            }
          />
          <Route
            path="/farmer/order-list"
            element={
              <ProtectedRoute allowedRoles={["farmer"]}>
                { <FarmerOrders /> }
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/Dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/product"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ProductPanel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/order"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <OrderPanel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/feedback"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <FeedbackPanel />
              </ProtectedRoute>
            }
          />
        </Routes>

        {!hideLayout && <Footer />}
      </>
    );
  }
