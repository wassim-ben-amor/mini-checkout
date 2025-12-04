import { useState, useEffect, useCallback } from "react";
import { Cart, Product } from "../types";
import { getCart, getProducts } from "../api/client";

interface CartSidebarProps {
  refreshTrigger: number;
}

export function CartSidebar({ refreshTrigger }: CartSidebarProps) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCart = useCallback(async () => {
    try {
      setLoading(true);
      const [cartData, productsData] = await Promise.all([
        getCart(),
        getProducts(),
      ]);
      setCart(cartData);
      setProducts(productsData);
    } catch (err) {
      console.error("Failed to load cart:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart, refreshTrigger]);

  function getProductName(productId: string): string {
    return products.find((p) => p.id === productId)?.name ?? "Unknown";
  }

  function getProductPrice(productId: string): number {
    return products.find((p) => p.id === productId)?.price ?? 0;
  }

  if (loading && !cart) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Your Cart</h2>
        <div style={styles.loading}>Loading...</div>
      </div>
    );
  }

  const isEmpty = !cart || cart.items.length === 0;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Your Cart</h2>

      {isEmpty ? (
        <div style={styles.empty}>Your cart is empty</div>
      ) : (
        <>
          <div style={styles.items}>
            {cart!.items.map((item) => {
              const lineTotal = getProductPrice(item.productId) * item.quantity;
              return (
                <div key={item.productId} style={styles.item}>
                  <div style={styles.itemInfo}>
                    <span>{getProductName(item.productId)}</span>
                    <span style={styles.itemQty}>× {item.quantity}</span>
                  </div>
                  <span style={styles.itemPrice}>€{lineTotal.toFixed(2)}</span>
                </div>
              );
            })}
          </div>

          <div style={styles.divider} />

          <div style={styles.totals}>
            <div style={styles.totalRow}>
              <span>Subtotal</span>
              <span>€{cart!.totals.subtotal.toFixed(2)}</span>
            </div>
            <div style={styles.totalRow}>
              <span>Tax (20%)</span>
              <span>€{cart!.totals.tax.toFixed(2)}</span>
            </div>
            {cart!.totals.discount !== 0 && (
              <div style={{ ...styles.totalRow, ...styles.discountRow }}>
                <span>Discount {cart!.promoCode && `(${cart!.promoCode})`}</span>
                <span>€{cart!.totals.discount.toFixed(2)}</span>
              </div>
            )}
            <div style={styles.divider} />
            <div style={{ ...styles.totalRow, ...styles.grandTotal }}>
              <span>Total</span>
              <span>€{cart!.totals.total.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    background: "var(--color-surface)",
    borderRadius: "var(--radius)",
    padding: "1.5rem",
    border: "1px solid var(--color-border)",
    minWidth: "300px",
  },
  title: {
    fontSize: "1.25rem",
    marginBottom: "1.5rem",
    color: "var(--color-text)",
  },
  loading: {
    color: "var(--color-text-muted)",
    textAlign: "center",
    padding: "2rem 0",
  },
  empty: {
    textAlign: "center",
    padding: "2rem 0",
    color: "var(--color-text-muted)",
  },
  items: { display: "flex", flexDirection: "column", gap: "0.75rem" },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemInfo: { display: "flex", gap: "0.5rem", alignItems: "center" },
  itemQty: { color: "var(--color-text-muted)", fontSize: "0.875rem" },
  itemPrice: { fontWeight: "500", color: "var(--color-text)" },
  divider: {
    height: "1px",
    background: "var(--color-border)",
    margin: "1rem 0",
  },
  totals: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    color: "var(--color-text-muted)",
    fontSize: "0.9rem",
  },
  discountRow: { color: "var(--color-success)" },
  grandTotal: {
    fontSize: "1.125rem",
    fontWeight: "600",
    color: "var(--color-text)",
  },
};
