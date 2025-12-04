import { useState } from "react";
import { CheckoutResponse } from "../types";
import { checkout } from "../api/client";

interface CheckoutSummaryProps {
  onCheckoutComplete: () => void;
}

export function CheckoutSummary({ onCheckoutComplete }: CheckoutSummaryProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<CheckoutResponse | null>(null);

  async function handleCheckout() {
    try {
      setLoading(true);
      setError(null);
      const result = await checkout();
      setOrderResult(result);
      onCheckoutComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  if (orderResult) {
    return (
      <div style={styles.container}>
        <div style={styles.success}>
          <div style={styles.successIcon}>✓</div>
          <h3 style={styles.successTitle}>Order Confirmed!</h3>
          <p style={styles.orderId}>Order: {orderResult.orderId.slice(0, 8)}</p>
          <p style={styles.total}>
            Total: €{orderResult.cart.totals.total.toFixed(2)}
          </p>
          <button onClick={() => setOrderResult(null)} style={styles.newOrder}>
            New Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {error && <div style={styles.error}>{error}</div>}
      <button
        onClick={handleCheckout}
        style={{
          ...styles.checkoutButton,
          ...(loading ? styles.buttonDisabled : {}),
        }}
        disabled={loading}
      >
        {loading ? "Processing..." : "Buy"}
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    background: "var(--color-surface)",
    borderRadius: "var(--radius)",
    padding: "1.5rem",
    border: "1px solid var(--color-border)",
  },
  checkoutButton: {
    width: "100%",
    background: "var(--color-primary)",
    color: "white",
    padding: "1rem",
    borderRadius: "var(--radius-sm)",
    fontWeight: "600",
    fontSize: "1rem",
  },
  buttonDisabled: { opacity: 0.5, cursor: "not-allowed" },
  error: {
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid var(--color-error)",
    borderRadius: "var(--radius-sm)",
    padding: "0.75rem 1rem",
    marginBottom: "1rem",
    color: "var(--color-error)",
    fontSize: "0.875rem",
  },
  success: { textAlign: "center" },
  successIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    background: "var(--color-success)",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
    margin: "0 auto 1rem",
  },
  successTitle: { fontSize: "1.25rem", marginBottom: "0.5rem" },
  orderId: { color: "var(--color-text-muted)", fontSize: "0.9rem" },
  total: {
    fontSize: "1.125rem",
    fontWeight: "600",
    margin: "1rem 0",
  },
  newOrder: {
    background: "transparent",
    color: "var(--color-primary)",
    padding: "0.75rem 1.5rem",
    borderRadius: "var(--radius-sm)",
    fontWeight: "500",
    border: "1px solid var(--color-primary)",
  },
};
