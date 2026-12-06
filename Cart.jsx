import { Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { Minus, Plus, Trash2 } from "lucide-react";

import { decreaseQuantity, increaseQuantity, removeFromCart } from "../redux/cartSlice";

import { toast } from "react-toastify";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;

  const total = subtotal + shipping;

  return (
    <section className="section container">
      <div className="page-heading">
        <h1>
          Shopping <em>Cart.</em>
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h3>Your Cart is Empty</h3>

          <Link to="/products" className="btn">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>

                  <strong>₹{item.price.toLocaleString("en-IN")}</strong>

                  {/* Quantity Controls */}

                  <div className="quantity-control">
                    <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                      <Minus size={14} />
                    </button>

                    <b>{item.quantity}</b>

                    <button onClick={() => dispatch(increaseQuantity(item.id))}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Remove Product */}

                <button
                  className="remove-btn"
                  onClick={() => {
                    dispatch(removeFromCart(item.id));

                    toast.info("Product removed");
                  }}
                >
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
          </div>

          {/* Order Summary */}

          <aside className="summary-card">
            <h2>Order Summary</h2>

            <div>
              <span>Subtotal</span>

              <b>₹{subtotal.toLocaleString("en-IN")}</b>
            </div>

            <div>
              <span>Shipping</span>

              <b>{shipping === 0 ? "FREE" : `₹${shipping}`}</b>
            </div>

            <div className="summary-total">
              <span>Total</span>

              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <Link to="/checkout" className="btn full-btn">
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
