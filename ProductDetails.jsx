import { useParams, Link } from "react-router-dom";

import { useDispatch } from "react-redux";

import { ShoppingBag, Star } from "lucide-react";

import { products } from "../data/products";

import { addToCart } from "../redux/cartSlice";

import { toast } from "react-toastify";

export default function ProductDetails() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="container section">
        <h2>Product Not Found</h2>
        <Link to="/products">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));

    toast.success("Added to cart!");
  };

  return (
    <section className="container section">
      <div className="detail-grid">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-copy">
          <span className="eyebrow">{product.category}</span>

          <h1>{product.name}</h1>

          <div className="rating">
            <Star size={16} fill="currentColor" />

            {product.rating}
          </div>

          <div className="detail-price">
            ₹{product.price.toLocaleString("en-IN")}
            <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          </div>

          <p>{product.description}</p>

          <button className="btn" onClick={handleAddToCart}>
            <ShoppingBag size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}
