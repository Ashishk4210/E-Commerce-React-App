import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Account from "./pages/Account";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import Products from "./pages/Products";
import { useState } from "react";


function App() {

  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  return (
    <div className="App">
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/category/:category" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails wishlist={wishlist} setWishlist={setWishlist} cart={cart} setCart={setCart} />} />
          <Route path="/wishlist" element={<Wishlist wishlist={wishlist} setWishlist={setWishlist} />} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
