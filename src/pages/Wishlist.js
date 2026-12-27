import { Link } from "react-router";
import ProductPreview from "../components/ProductPreview";

const Wishlist = ({ wishlist, setWishlist }) => {
  const removeWishlist = (id) => {
    setWishlist((items) => items.filter((item) => item.id !== id));
  };

  return (
    <section className="collection-page" aria-labelledby="wishlist-title">
      <div className="breadcrumb">
        <Link to="/">Home</Link><span aria-hidden="true">/</span><span>Saved items</span>
      </div>
      <div className="collection-heading">
        <div>
          <p className="section-label">Keep the good ones close</p>
          <h1 id="wishlist-title">Saved items <span className="heading-count">{wishlist.length}</span></h1>
        </div>
      </div>
      {wishlist.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-mark" aria-hidden="true">♡</p>
          <h2>Your saved list starts here.</h2>
          <p>Save products as you browse and find them here later.</p>
          <Link className="button button-dark" to="/products/category/all">Explore products <span aria-hidden="true">↗</span></Link>
        </div>
      ) : (
        <div className="collection-grid">
          {wishlist.map((product) => (
            <ProductPreview
              product={product}
              actionLabel="Remove from saved"
              onAction={() => removeWishlist(product.id)}
              key={product.id}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Wishlist;
