export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartTotals {
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
}

export interface Cart {
  items: CartItem[];
  totals: CartTotals;
  promoCode?: string | null;
}

export interface CheckoutResponse {
  orderId: string;
  cart: Cart;
}

export interface ApiError {
  message: string;
}
