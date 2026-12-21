import { Route, Routes } from "react-router";
import Home from "./Home";
import Navbar from "./Navbar";
import Wishlist from "./Wishlist";
import Cart from "./Cart";
import Account from "./Account";
import NotFound from "./NotFound";
import Footer from "./Footer";
import ProductDetails from "./ProductDetails";
import Products from "./Products";


function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/category/:category" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
