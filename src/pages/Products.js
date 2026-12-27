import { Link, useParams, useSearchParams } from "react-router";
import ProductPreview from "../components/ProductPreview";
import useFetch from "../components/useFetch";

const Products = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("search")?.trim() || "";
  const url = category === "all"
    ? "https://fakestoreapi.com/products"
    : `https://fakestoreapi.com/products/category/${category}`;
  const { data: products, isPending, error } = useFetch(url);
  const visibleProducts = products?.filter((product) => {
    const searchable = `${product.title} ${product.description} ${product.category}`.toLowerCase();
    return searchable.includes(query.toLowerCase());
  }) || [];
  const categoryLabel = category === "all"
    ? "All products"
    : category.replace(/(^\w|\s\w)/g, (match) => match.toUpperCase());

  return (
    <section className="listing-page" aria-labelledby="listing-title">
      <div className="breadcrumb">
        <Link to="/">Home</Link><span aria-hidden="true">/</span><span>{categoryLabel}</span>
      </div>
      <div className="listing-heading">
        <div>
          <p className="section-label">{query ? "Search results" : "The Goods Co."}</p>
          <h1 id="listing-title">{query ? `Results for “${query}”` : categoryLabel}</h1>
        </div>
        {!isPending && !error && (
          <p className="result-count">{visibleProducts.length} {visibleProducts.length === 1 ? "piece" : "pieces"}</p>
        )}
      </div>

      {isPending && <p className="page-status" role="status">Loading products…</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {!isPending && !error && visibleProducts.length === 0 && (
        <div className="empty-message">
          <p>{query ? "No products match your search." : "No products are available in this collection right now."}</p>
          {query && <Link className="underlined-link" to={`/products/category/${category}`}>Clear search</Link>}
        </div>
      )}
      <div className="product-grid">
        {visibleProducts.map((product) => <ProductPreview product={product} key={product.id} />)}
      </div>
    </section>
  );
};

export default Products;
