import { Link } from "react-router";
import ProductPreview from "../components/ProductPreview";

const Cart = ({ cart, setCart }) => {
  const removeCart = (id) => {
    setCart((items) => items.filter((item) => item.id !== id));
  };
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <section className="collection-page" aria-labelledby="cart-title">
      <div className="breadcrumb">
        <Link to="/">Home</Link><span aria-hidden="true">/</span><span>Shopping bag</span>
      </div>
      <div className="collection-heading">
        <div>
          <p className="section-label">Your collection</p>
          <h1 id="cart-title">Shopping bag <span className="heading-count">{cart.length}</span></h1>
        </div>
        {cart.length > 0 && (
          <div className="subtotal">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
        )}
      </div>
      {cart.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-mark" aria-hidden="true">—</p>
          <h2>Your bag is taking a pause.</h2>
          <p>Explore the collection and add something you love.</p>
          <Link className="button button-dark" to="/products/category/all">Explore products <span aria-hidden="true">↗</span></Link>
        </div>
      ) : (
        <div className="collection-grid">
          {cart.map((product) => (
            <ProductPreview
              product={product}
              actionLabel="Remove from bag"
              onAction={() => removeCart(product.id)}
              key={product.id}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Cart;
