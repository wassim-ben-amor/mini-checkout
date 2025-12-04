import { useState, useEffect } from "react";
import { Product } from "../types";
import { getProducts } from "../api/client";

interface ProductListProps {
  onCartUpdate: () => void;
}

export function ProductList({ onCartUpdate: _onCartUpdate }: ProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleAddToCart(_productId: string) {}

  if (loading) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Products</h2>
        <div style={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Products</h2>
      {error && <div style={styles.error}>{error}</div>}
      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <div style={styles.cardContent}>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.price}>€{product.price.toFixed(2)}</p>
              <p style={styles.stock}>{product.stock} in stock</p>
            </div>
            <button
              style={styles.button}
              onClick={() => handleAddToCart(product.id)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { flex: 1 },
  title: {
    fontSize: "1.5rem",
    marginBottom: "1.5rem",
    color: "var(--color-text)",
  },
  loading: {
    color: "var(--color-text-muted)",
    padding: "2rem",
    textAlign: "center",
  },
  error: {
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid var(--color-error)",
    borderRadius: "var(--radius-sm)",
    padding: "0.75rem 1rem",
    marginBottom: "1rem",
    color: "var(--color-error)",
    fontSize: "0.875rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "1rem",
  },
  card: {
    background: "var(--color-surface)",
    borderRadius: "var(--radius)",
    padding: "1.5rem",
    border: "1px solid var(--color-border)",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  cardContent: { flex: 1 },
  productName: {
    fontSize: "1.125rem",
    marginBottom: "0.5rem",
    color: "var(--color-text)",
  },
  price: {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "var(--color-primary)",
    marginBottom: "0.25rem",
  },
  stock: { fontSize: "0.875rem", color: "var(--color-text-muted)" },
  button: {
    background: "var(--color-primary)",
    color: "white",
    padding: "0.75rem 1rem",
    borderRadius: "var(--radius-sm)",
    fontWeight: "500",
    fontSize: "0.875rem",
  },
};
