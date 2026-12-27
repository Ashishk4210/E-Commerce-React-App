import { Link } from "react-router";

const ProductPreview = ({ product, actionLabel, onAction }) => {
  const price = Number.isFinite(Number(product.price)) ? Number(product.price).toFixed(2) : product.price;

  return (
    <article className="product-card">
      <Link className="product-image-link" to={`/products/${product.id}`} aria-label={`View ${product.title}`}>
        <img className="product-image" src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-card-info">
        <Link className="product-title" to={`/products/${product.id}`}>{product.title}</Link>
        <div className="product-card-meta">
          <span className="product-price">${price}</span>
          {product.rating?.rate != null && (
            <span className="product-rating" aria-label={`Rated ${product.rating.rate} out of 5`}>
              <span aria-hidden="true">★</span> {product.rating.rate}
            </span>
          )}
        </div>
        {onAction && (
          <button className="text-action" type="button" onClick={onAction}>
            {actionLabel}
          </button>
        )}
      </div>
    </article>
  );
};

export default ProductPreview;
