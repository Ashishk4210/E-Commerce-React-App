import { Link, useNavigate, useParams } from "react-router";
import useFetch from "../components/useFetch";

const ProductDetails = ({ wishlist, cart, setCart, setWishlist }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: product, isPending, error } = useFetch(`https://fakestoreapi.com/products/${id}`);
  const price = product && Number.isFinite(Number(product.price))
    ? Number(product.price).toFixed(2)
    : product?.price;

  const addToWishlist = () => {
    if (!wishlist.some((item) => item.id === product.id)) {
      setWishlist((items) => [...items, product]);
    }
    navigate("/wishlist");
  };

  const addToCart = () => {
    if (!cart.some((item) => item.id === product.id)) {
      setCart((items) => [...items, product]);
    }
    navigate("/cart");
  };

  if (isPending) {
    return <p className="page-status detail-status" role="status">Loading product…</p>;
  }
  if (error) {
    return <p className="error-message detail-status" role="alert">{error}</p>;
  }
  if (!product) {
    return <p className="error-message detail-status" role="alert">This product could not be found.</p>;
  }

  return (
    <section className="detail-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/products/category/${product.category}`}>{product.category}</Link>
      </div>
      <div className="detail-layout">
        <div className="detail-image-frame">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-copy">
          <p className="section-label">{product.category}</p>
          <h1>{product.title}</h1>
          <div className="detail-price-rating">
            <p className="detail-price">${price}</p>
            {product.rating?.rate != null && (
              <p className="detail-rating">
                <span aria-hidden="true">★</span> {product.rating.rate}
                {product.rating.count != null && <span> · {product.rating.count} reviews</span>}
              </p>
            )}
          </div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-actions">
            <button className="button button-dark" type="button" onClick={addToCart}>
              Add to bag <span aria-hidden="true">↗</span>
            </button>
            <button className="button button-outline" type="button" onClick={addToWishlist}>
              Save for later
            </button>
          </div>
          <p className="detail-note">Product information and pricing are provided by the current catalog.</p>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
