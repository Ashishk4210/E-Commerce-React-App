import { Link } from "react-router";

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-brand-block">
        <Link className="brand footer-brand" to="/">
          The Goods <span>Co.</span>
        </Link>
        <p>Find your next favourite.</p>
      </div>
      <div className="footer-navigation">
        <div>
          <h2>Discover</h2>
          <Link to="/products/category/all">All products</Link>
          <Link to="/products/category/electronics">Electronics</Link>
          <Link to="/products/category/jewelery">Jewelry</Link>
        </div>
        <div>
          <h2>Your collection</h2>
          <Link to="/wishlist">Saved items</Link>
          <Link to="/cart">Shopping bag</Link>
          <Link to="/account">Account</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} The Goods Co.</span>
        <Link to="/">Back to the top <span aria-hidden="true">↑</span></Link>
      </div>
    </div>
  </footer>
);

export default Footer;
