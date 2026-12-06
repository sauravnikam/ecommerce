import { Link } from "react-router-dom";

import { products } from "../data/products";

import ProductSlider from "../components/ProductSlider";

import { ArrowRight, Truck, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">THE NEW EVERYDAY</span>

            <h1>
              Find your next
              <br />
              <em>favourite thing.</em>
            </h1>

            <p>Discover products that make your everyday life better.</p>

            <Link to="/products" className="btn">
              Explore Collection
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200" alt="Shopping collection" />
          </div>
        </div>
      </section>

      {/* Benefits */}

      <section className="container benefit-row">
        <div>
          <Truck />
          <span>
            <b>Free Shipping</b>
            <small>On orders above ₹999</small>
          </span>
        </div>

        <div>
          <ShieldCheck />
          <span>
            <b>Quality Products</b>
            <small>Curated collections</small>
          </span>
        </div>
      </section>

      {/* Categories */}

      <section className="section container">
        <div className="section-heading">
          <h2>Shop by Category</h2>
        </div>

        <div className="category-grid">
          {["Men", "Women", "Footwear", "Accessories"].map((category) => (
            <Link key={category} to={`/products?category=${category}`} className="category-tile">
              <h3>{category}</h3>

              <span>Shop Now →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}

      <section className="section container">
        <div className="section-heading">
          <h2>Trending Products</h2>

          <Link to="/products">View All →</Link>
        </div>

        <ProductSlider products={products.slice(0, 8)} />
      </section>

      {/* Promotional Section */}

      <section className="promo container">
        <div>
          <h2>
            Good finds.
            <br />
            Better everyday.
          </h2>

          <p>Explore our latest collection.</p>

          <Link to="/products" className="btn">
            Shop Now
          </Link>
        </div>

        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000" alt="Fashion collection" />
      </section>
    </>
  );
}
