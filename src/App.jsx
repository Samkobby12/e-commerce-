
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CartProvider from "./CartContext"
import { ThemeProvider } from "./ThemeContext";


import ProductList from "./ProductList.jsx";
import Footer from "./Footer.jsx";
import CartPage from "./CartPage.jsx";
import NavbarHeader from "./NavbarHeader";
import About from "./pages/About";
import ProductDetails from "./pages/ProductDetails";
import ContactPage from "./pages/ContactPage";




function App() {

  return(
    <ThemeProvider>
      <CartProvider>
       <BrowserRouter>
          <NavbarHeader />
          <main className="pt-16 min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/about" element={<About />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/contact" element= {<ContactPage />} />
              <Route path="/products/:id" element= {<ProductDetails />} />
          </Routes>
        </main>
        <Footer />
    </BrowserRouter>
  </CartProvider>
  </ThemeProvider>
  );
}
export default App;