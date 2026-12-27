import { Link } from "react-router";

const Account = () => (
  <section className="account-page">
    <p className="section-label">The Goods Co.</p>
    <h1>Your account</h1>
    <p className="account-message">
      Account sign-in isn’t available in this version of the store.
    </p>
    <Link className="underlined-link" to="/products/category/all">Continue browsing <span aria-hidden="true">↗</span></Link>
  </section>
);

export default Account;
