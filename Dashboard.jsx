import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { products } from "../data/products";

import { useSelector } from "react-redux";

// Dummy sales data

const salesData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18500 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 24000 },
  { month: "May", revenue: 21000 },
  { month: "Jun", revenue: 29500 },
];

// Category data

const categoryData = [
  { name: "Men", value: 35 },
  { name: "Women", value: 30 },
  { name: "Footwear", value: 22 },
  { name: "Accessories", value: 13 },
];

const COLORS = ["#d9f36a", "#89b8a2", "#e9a77d", "#9da9d5"];

export default function Dashboard() {
  const cart = useSelector((state) => state.cart.items);

  const wishlist = useSelector((state) => state.wishlist.items);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="section container">
      <div className="page-heading">
        <span className="eyebrow">STORE OVERVIEW</span>

        <h1>
          Insights & <em>Analytics.</em>
        </h1>

        <p>Sample statistics for your store.</p>
      </div>

      {/* Statistics Cards */}

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Products</span>

          <strong>{products.length}</strong>

          <small>Products in catalogue</small>
        </div>

        <div className="stat-card">
          <span>Cart Items</span>

          <strong>{cartCount}</strong>

          <small>Current visitor cart</small>
        </div>

        <div className="stat-card">
          <span>Wishlist</span>

          <strong>{wishlist.length}</strong>

          <small>Saved products</small>
        </div>

        <div className="stat-card">
          <span>Sample Revenue</span>

          <strong>₹1.20L</strong>

          <small>Illustrative data</small>
        </div>
      </div>

      {/* Charts */}

      <div className="charts-grid">
        {/* Bar Chart */}

        <div className="chart-card">
          <h2>Monthly Revenue</h2>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="revenue" fill="#243a32" radius={[7, 7, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}

        <div className="chart-card">
          <h2>Category Distribution</h2>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="48%" outerRadius={90} label>
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index]} />
                ))}
              </Pie>

              <Tooltip />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
