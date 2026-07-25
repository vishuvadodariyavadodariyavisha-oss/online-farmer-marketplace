import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouters from "./Routes";
import { CartProvider } from "./context/cartProvider"; 
import { AuthProvider } from "./context/AuthContext"; // 👈 add auth context

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>        {/* 👈 Wrap with AuthProvider */}
        <CartProvider>      {/* 👈 Then wrap with CartProvider */}
          <AppRouters />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
