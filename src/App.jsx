import { useState } from "react";
import { useData } from "./useData";
import ProductCard from "./components/ProductCard";

const App = () => {
  const { products, categories, loading, error } = useData();
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const allCategories = ["All", ...categories];

  if (loading)
    return (
      <div className="loader-wrap">
        <div className="loader" />
        <p>Loading products...</p>
      </div>
    );

  if (error)
    return (
      <div className="loader-wrap">
        <p className="error">{error}</p>
      </div>
    );

  return (
    <div className="app">

      <main className="main">
        <aside className="sidebar">
          <p className="sidebar-label">Categories</p>
          <ul className="cat-list">
            {allCategories.map((cat) => (
              <li key={cat}>
                <button
                  className={`cat-btn ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="grid-section">
          <div className="grid-header">
            <h2 className="grid-title">
              {activeCategory === "All" ? "All Products" : activeCategory}
            </h2>
            <span className="grid-count">{filtered.length} items</span>
          </div>
          <div className="grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;