import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch all products on page load
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://localhost:5000/api/products");
        const data = await res.json();
        setProducts(data);
        if (data.length > 0) {
          setSelected(data[0]);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const handleSelect = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`);
      const data = await res.json();
      setSelected(data);
    } catch (err) {
      console.error("Error fetching product:", err);
    }
  };

  if (loading) {
    return (
      <div className="app-root">
        <div className="app-card">
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-root">
      <div className="app-card">
        <header className="app-header">
          <h1>Mini E-commerce</h1>
          <p className="app-subtitle">
            Simple full-stack demo – React frontend + Node/Express backend
          </p>
        </header>

        <main className="app-layout">
          {/* Product list */}
          <section className="list-panel">
            <h2>Products</h2>
            <ul className="product-list">
              {products.map((p) => (
                <li
                  key={p.id}
                  className={
                    "product-item" +
                    (selected && selected.id === p.id ? " product-item--active" : "")
                  }
                >
                  <div>
                    <div className="product-name">{p.name}</div>
                    <div className="product-price">
                      ₹{p.price.toLocaleString()}
                    </div>
                  </div>
                  <button
                    className="view-btn"
                    onClick={() => handleSelect(p.id)}
                  >
                    View
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Product details */}
          <section className="detail-panel">
            <h2>Product Details</h2>
            {selected ? (
              <div className="detail-card">
                <div className="detail-row">
                  <span className="detail-label">Name:</span>
                  <span>{selected.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Price:</span>
                  <span>₹{selected.price.toLocaleString()}</span>
                </div>
                <div className="detail-row detail-description">
                  <span className="detail-label">Description:</span>
                  <span>{selected.description}</span>
                </div>
              </div>
            ) : (
              <p>Select a product to see details.</p>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
