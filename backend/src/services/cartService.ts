import { Cart, CartItem, CartTotals } from "../types";

let cartItems: CartItem[] = [];

function computeCartTotals(items: CartItem[]): CartTotals {
  const subtotal = 0;
  const tax = 0;
  const discount = 0;
  const total = 0;

  return { subtotal, tax, discount, total };
}

export function getCart(): Cart {
  return {
    items: [...cartItems],
    totals: computeCartTotals(cartItems),
  };
}

export function clearCart(): void {
  cartItems = [];
}
