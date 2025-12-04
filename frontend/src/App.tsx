import { useState } from "react";
import { ProductList } from "./components/ProductList";
import { CartSidebar } from "./components/CartSidebar";
import { CheckoutSummary } from "./components/CheckoutSummary";

function App() {
  const [cartRefreshTrigger, setCartRefreshTrigger] = useState(0);

  function refreshCart() {
    setCartRefreshTrigger((prev) => prev + 1);
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.logo}>Mini Checkout</h1>
      </header>

      <main style={styles.main}>
        <div style={styles.productsSection}>
          <ProductList onCartUpdate={refreshCart} />
        </div>

        <aside style={styles.sidebar}>
          <CartSidebar refreshTrigger={cartRefreshTrigger} />
          <CheckoutSummary onCheckoutComplete={refreshCart} />
        </aside>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: "100vh", display: "flex", flexDirection: "column" },
  header: {
    padding: "1.5rem 2rem",
    borderBottom: "1px solid var(--color-border)",
    background: "var(--color-surface)",
  },
  logo: { fontSize: "1.5rem", fontWeight: "700", color: "var(--color-text)" },
  main: {
    flex: 1,
    display: "flex",
    gap: "2rem",
    padding: "2rem",
    maxWidth: "1400px",
    width: "100%",
    margin: "0 auto",
  },
  productsSection: { flex: 1 },
  sidebar: {
    width: "340px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
};

export default App;
