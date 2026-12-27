import { useState } from "react";
import { Link, useNavigate } from "react-router";

const categories = [
  { label: "All products", path: "/products/category/all" },
  { label: "Electronics", path: "/products/category/electronics" },
  { label: "Jewelry", path: "/products/category/jewelery" },
  { label: "Men's clothing", path: "/products/category/men's clothing" },
  { label: "Women's clothing", path: "/products/category/women's clothing" },
];

const Navbar = ({ theme, onToggleTheme, cartCount, wishlistCount }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/products/category/all?search=${encodeURIComponent(searchTerm.trim())}`);
    setSearchOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-main">
        <Link className="brand" to="/" aria-label="The Goods Co. home">
          The Goods <span>Co.</span>
        </Link>

        <nav className="primary-nav" aria-label="Main navigation">
          <button
            className="nav-menu-trigger"
            type="button"
            aria-expanded={categoriesOpen}
            aria-controls="category-menu"
            onClick={() => setCategoriesOpen((open) => !open)}
          >
            Shop <span className="chevron" aria-hidden="true"><ion-icon name="chevron-down-outline"></ion-icon></span>
          </button>
          <Link to="/products/category/all">All products</Link>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            aria-label={searchOpen ? "Close search" : "Search products"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.6" />
              <path d="m16 16 4.1 4.1" />
            </svg>
          </button>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={onToggleTheme}
          >
            <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
            <span className="theme-toggle-label">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <Link className="header-link" to="/wishlist" aria-label={`Wishlist, ${wishlistCount} items`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 8.7c0 4-8.8 10.2-8.8 10.2S3.2 12.7 3.2 8.7a4.1 4.1 0 0 1 7.2-2.6l1.6 1.7 1.6-1.7a4.1 4.1 0 0 1 7.2 2.6Z" />
            </svg>
            <span className="header-label">Saved</span>
            {wishlistCount > 0 && <span className="count-badge">{wishlistCount}</span>}
          </Link>
          <Link className="header-link bag-link" to="/cart" aria-label={`Bag, ${cartCount} items`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8h14l1 12H4L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="header-label">Bag</span>
            <span className="count-badge">{cartCount}</span>
          </Link>
        </div>
      </div>

      {categoriesOpen && (
        <nav className="category-menu" id="category-menu" aria-label="Shop by category">
          {categories.map((category) => (
            <Link
              key={category.path}
              to={category.path}
              onClick={() => setCategoriesOpen(false)}
            >
              {category.label}
            </Link>
          ))}
        </nav>
      )}

      {searchOpen && (
        <form className="search-panel" role="search" onSubmit={handleSearch}>
          <label className="visually-hidden" htmlFor="site-search">Search the catalog</label>
          <input
            id="site-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search the catalog"
            autoFocus
          />
          <button className="search-submit" type="submit">Search</button>
        </form>
      )}
    </header>
  );
};

export default Navbar;
