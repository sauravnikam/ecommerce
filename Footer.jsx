import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="brand">
            shop<span>sphere</span>
          </Link>

          <p>Everyday essentials, elevated.</p>
        </div>

        <div className="footer-links">
          <Link to="/products">Shop All</Link>

          <Link to="/wishlist">Wishlist</Link>

          <Link to="/cart">Your Cart</Link>
        </div>

        <small>© 2026 ShopSphere. Demo storefront.</small>
      </div>
    </footer>
  );
}
