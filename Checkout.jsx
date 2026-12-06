import { useState } from "react";

import { useSelector } from "react-redux";

import { useNavigate, Link } from "react-router-dom";

import { checkoutSchema } from "../utils/validation";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
};

export default function Checkout() {
  const [form, setForm] = useState(initialForm);

  const [errors, setErrors] = useState({});

  const items = useSelector((state) => state.cart.items);

  const navigate = useNavigate();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const total = subtotal + (subtotal > 0 && subtotal < 999 ? 99 : 0);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = checkoutSchema.safeParse(form);

    if (!result.success) {
      const newErrors = {};

      result.error.issues.forEach((issue) => {
        newErrors[issue.path[0]] = issue.message;
      });

      setErrors(newErrors);

      return;
    }

    setErrors({});

    sessionStorage.setItem("shopsphere-checkout", JSON.stringify(form));

    navigate("/payment");
  };

  if (items.length === 0) {
    return (
      <section className="container section empty-state">
        <h2>Your cart is empty</h2>

        <Link to="/products" className="btn">
          Shop Now
        </Link>
      </section>
    );
  }

  return (
    <section className="section container">
      <div className="page-heading">
        <h1>
          Delivery <em>Details.</em>
        </h1>
      </div>

      <div className="checkout-layout">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <h2>Customer Information</h2>

          {[
            ["fullName", "Full Name", "text"],
            ["email", "Email Address", "email"],
            ["phone", "Mobile Number", "tel"],
            ["address", "Delivery Address", "text"],
            ["city", "City", "text"],
            ["pincode", "PIN Code", "text"],
          ].map(([name, label, type]) => (
            <label className="field" key={name}>
              {label}

              <input type={type} name={name} value={form[name]} onChange={handleChange} placeholder={label} />

              {errors[name] && <small className="field-error">{errors[name]}</small>}
            </label>
          ))}

          <button className="btn full-btn" type="submit">
            Continue to Payment
          </button>
        </form>

        <aside className="summary-card">
          <h2>Order Summary</h2>

          {items.map((item) => (
            <div key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <b>₹{(item.price * item.quantity).toLocaleString("en-IN")}</b>
            </div>
          ))}

          <div className="summary-total">
            <span>Total</span>

            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
