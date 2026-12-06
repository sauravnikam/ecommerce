import { Link } from "react-router-dom";

import { Heart, ShoppingBag, Star } from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../redux/cartSlice";

import { toggleWishlist } from "../redux/wishlistSlice";

import { toast } from "react-toastify";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const saved = useSelector((state) => state.wishlist.items.some((item) => item.id === product.id));

  const handleAddToCart = () => {
    dispatch(addToCart(product));

    toast.success("Product added to cart!");
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));

    toast.info(saved ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <span className="product-tag">{product.tag}</span>

        <button className={`wish-btn ${saved ? "active" : ""}`} onClick={handleWishlist}>
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>

        <button className="quick-add" onClick={handleAddToCart}>
          <ShoppingBag size={16} />
          Add to Cart
        </button>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>

          <span>
            <Star size={13} fill="currentColor" />
            {product.rating}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>

        <div className="price-row">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>

          <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
        </div>
      </div>
    </article>
  );
}
