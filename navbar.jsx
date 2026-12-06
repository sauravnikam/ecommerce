import { Link, NavLink } from "react-router-dom";

import { ShoppingBag, Heart, Store } from "lucide-react";

import { useSelector } from "react-redux";

export default function Navbar() {
  const cartCount = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  const wishlistCount = useSelector((state) => state.wishlist.items.length);

  return (
    <header className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <Store size={19} />
          </span>
          shop<span>sphere</span>
        </Link>

        <nav>
          <NavLink to="/">Home</NavLink>

          <NavLink to="/products">Shop</NavLink>

          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/wishlist" className="icon-link">
            <Heart size={20} />
            <small>{wishlistCount}</small>
          </Link>

          <Link to="/cart" className="icon-link">
            <ShoppingBag size={20} />
            <small>{cartCount}</small>
          </Link>
        </div>
      </div>
    </header>
  );
}
