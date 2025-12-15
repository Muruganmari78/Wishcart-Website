import { useState } from "react";
import products from "../data/product";
import { useCart } from "../Context/Cartcontext";

export default function Home() {
  const { addToCart } = useCart();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold mb-4">Shop Products</h2>

      {/* Search + Filter */}
      <div className="row mb-4 g-3">
        <div className="col-12 col-md-6">
          <input
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-6">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products */}
      <div className="row g-4">
        {filteredProducts.map(p => (
          <div
            key={p.id}
            className="col-6 col-sm-6 col-md-4 col-lg-3"
          >
            <div className="product-card h-100">
              
              {/* IMAGE FIX */}
              <div className="product-img-wrapper">
                <img src={p.image} alt={p.name} />
              </div>

              <div className="p-3 text-center">
                <h6 className="product-title">{p.name}</h6>
                <p className="price">₹{p.price}</p>
                <button
                  className="btn btn-dark btn-sm w-100"
                  onClick={() => addToCart(p)}
                >
                  Add to Cart
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
