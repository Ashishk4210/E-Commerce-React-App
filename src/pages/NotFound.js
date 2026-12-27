import { Link } from "react-router";

const NotFound = () => (
  <section className="not-found-page">
    <p className="section-label">The Goods Co.</p>
    <h1>This page isn’t here.</h1>
    <p>The address may have changed, or the page may no longer be available.</p>
    <Link className="button button-dark" to="/">Back to home <span aria-hidden="true">↗</span></Link>
  </section>
);

export default NotFound;
