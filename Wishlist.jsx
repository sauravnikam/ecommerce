import { Link } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";

import { toggleWishlist } from "../redux/wishlistSlice";

import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const items = useSelector((state) => state.wishlist.items);

  const dispatch = useDispatch();

  return (
    <section className="section container">
      <div className="page-heading">
        <h1>
          Your <em>Wishlist.</em>
        </h1>
      </div>

      {items.length > 0 ? (
        <>
          <div className="product-grid">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <button className="text-button" onClick={() => items.forEach((product) => dispatch(toggleWishlist(product)))}>
            Clear Wishlist
          </button>
        </>
      ) : (
        <div className="empty-state">
          <h3>Your Wishlist is Empty</h3>

          <p>Save your favourite products here.</p>

          <Link to="/products" className="btn">
            Explore Products
          </Link>
        </div>
      )}
    </section>
  );
}
