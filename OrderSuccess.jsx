import { Link } from "react-router-dom";

import { CheckCircle2, PackageCheck } from "lucide-react";

export default function OrderSuccess() {
  const order = JSON.parse(sessionStorage.getItem("shopsphere-order") || "null");

  return (
    <section className="container section success-wrap">
      <div className="success-card">
        <CheckCircle2 size={58} />

        <span className="eyebrow">ORDER CONFIRMED</span>

        <h1>
          Thank you for <em>shopping.</em>
        </h1>

        <p>Your demo order has been created successfully.</p>

        {order && (
          <div className="order-receipt">
            <div>
              <span>Order ID</span>
              <b>{order.id}</b>
            </div>

            <div>
              <span>Total Amount</span>
              <b>₹{order.total.toLocaleString("en-IN")}</b>
            </div>

            <div>
              <span>Payment Method</span>
              <b>{order.method.toUpperCase()}</b>
            </div>

            <div>
              <span>Order Date</span>
              <b>{order.createdAt}</b>
            </div>
          </div>
        )}

        <PackageCheck size={28} />

        <p className="muted">This is a frontend demonstration. No real order or payment was processed.</p>

        <Link to="/products" className="btn">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
