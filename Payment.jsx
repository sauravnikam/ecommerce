import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { CreditCard, Smartphone, Banknote } from "lucide-react";

import { clearCart } from "../redux/cartSlice";

import { toast } from "react-toastify";

export default function Payment() {
  const [method, setMethod] = useState("upi");

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const total = subtotal + (subtotal > 0 && subtotal < 999 ? 99 : 0);

  const handlePayment = () => {
    if (!items.length) {
      toast.error("Your cart is empty");

      navigate("/products");

      return;
    }

    const order = {
      id: "SS" + Date.now().toString().slice(-7),

      total,

      items,

      method,

      createdAt: new Date().toLocaleString("en-IN"),
    };

    sessionStorage.setItem("shopsphere-order", JSON.stringify(order));

    dispatch(clearCart());

    toast.success("Demo payment successful!");

    navigate("/order-success");
  };

  if (!items.length) {
    return (
      <section className="container section empty-state">
        <h2>No items to pay for</h2>

        <Link to="/products" className="btn">
          Shop Now
        </Link>
      </section>
    );
  }

  return (
    <section className="section container narrow">
      <div className="page-heading">
        <h1>
          Choose How to <em>Pay.</em>
        </h1>

        <p>This is a demo payment page. No real money will be charged.</p>
      </div>

      <div className="form-card">
        <h2>Payment Methods</h2>

        <div className="payment-options">
          <button className={`payment-option ${method === "upi" ? "selected" : ""}`} onClick={() => setMethod("upi")}>
            <Smartphone />

            <span>UPI Payment</span>

            {method === "upi" ? "●" : "○"}
          </button>

          <button className={`payment-option ${method === "card" ? "selected" : ""}`} onClick={() => setMethod("card")}>
            <CreditCard />

            <span>Credit / Debit Card</span>

            {method === "card" ? "●" : "○"}
          </button>

          <button className={`payment-option ${method === "cod" ? "selected" : ""}`} onClick={() => setMethod("cod")}>
            <Banknote />

            <span>Cash on Delivery</span>

            {method === "cod" ? "●" : "○"}
          </button>
        </div>

        <div className="demo-banner">This is a frontend payment simulation. No actual transaction will take place.</div>

        <div className="summary-total">
          <span>Amount Payable</span>

          <strong>₹{total.toLocaleString("en-IN")}</strong>
        </div>

        <button className="btn full-btn" onClick={handlePayment}>
          Simulate Successful Payment
        </button>

        <button className="text-button" onClick={() => toast.error("Demo payment failed. No money was charged.")}>
          Simulate Failed Payment
        </button>
      </div>
    </section>
  );
}
