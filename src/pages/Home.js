import { Link } from "react-router";
import ProductPreview from "../components/ProductPreview";
import useFetch from "../components/useFetch";

const Home = () => {
  const { data: products, isPending, error } = useFetch("https://fakestoreapi.com/products");
  const featured = products?.slice(0, 4) || [];

  return (
    <div className="home-page">
      <section className="home-intro" aria-labelledby="home-title">
        <div className="home-intro-copy">
          <p className="section-label">The Goods Co.</p>
          <h1 id="home-title">Find your<br />next favourite.</h1>
          <p className="intro-description">
            A thoughtful place to discover everyday goods across the things you love.
          </p>
          <Link className="button button-dark" to="/products/category/all">
            Explore all products <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="home-intro-catalog" aria-label="A preview of the current catalog">
          {isPending && <div className="catalog-loading" role="status">Loading the collection…</div>}
          {error && <p className="inline-error" role="alert">{error}</p>}
          {featured.slice(0, 2).map((product, index) => (
            <Link className={`intro-product intro-product-${index + 1}`} to={`/products/${product.id}`} key={product.id}>
              <img src={product.image} alt="" />
              <span>{product.title}</span>
              <span className="intro-product-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
          {!isPending && !error && featured.length === 0 && (
            <p className="catalog-loading">The collection is currently empty.</p>
          )}
        </div>
      </section>

      <section className="home-collection" aria-labelledby="collection-title">
        <div className="section-heading">
          <div>
            <p className="section-label">A closer look</p>
            <h2 id="collection-title">From the collection</h2>
          </div>
          <Link className="underlined-link" to="/products/category/all">
            View all <span aria-hidden="true">↗</span>
          </Link>
        </div>
        {isPending && <p className="page-status" role="status">Loading the collection…</p>}
        {error && <p className="error-message" role="alert">{error}</p>}
        {!isPending && !error && featured.length === 0 && (
          <p className="empty-message">No products are available right now.</p>
        )}
        <div className="product-grid">
          {featured.map((product) => <ProductPreview product={product} key={product.id} />)}
        </div>
      </section>
    </div>
  );
};

export default Home;
