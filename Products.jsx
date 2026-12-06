import { useState, useMemo } from "react";

import { useSearchParams } from "react-router-dom";

import { Search } from "lucide-react";

import { products } from "../data/products";

import ProductCard from "../components/ProductCard";

export default function Products() {
  const [params] = useSearchParams();

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState(params.get("category") || "All");

  const [sort, setSort] = useState("featured");

  const [maxPrice, setMaxPrice] = useState(5000);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = category === "All" || product.category === category;

      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sort, maxPrice]);

  return (
    <section className="section container">
      <div className="page-heading">
        <h1>
          Explore <em>Products.</em>
        </h1>

        <p>Find your favourite products.</p>
      </div>

      {/* Search */}

      <div className="shop-toolbar">
        <label className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        {/* Category Filter */}

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>

          <option value="Men">Men</option>

          <option value="Women">Women</option>

          <option value="Footwear">Footwear</option>

          <option value="Accessories">Accessories</option>
        </select>

        {/* Sorting */}

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">Featured</option>

          <option value="low">Price: Low to High</option>

          <option value="high">Price: High to Low</option>

          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Price Filter */}

      <div className="filter-line">
        <span>{filteredProducts.length} Products</span>

        <label>
          Maximum Price: ₹{maxPrice}
          <input
            type="range"
            min="500"
            max="5000"
            step="100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </label>
      </div>

      {/* Product Grid */}

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No Products Found</h3>

          <p>Try another search.</p>

          <button
            className="btn"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setMaxPrice(5000);
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </section>
  );
}
