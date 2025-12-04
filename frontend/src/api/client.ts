import { Product, Cart, CheckoutResponse, ApiError } from "../types";

const API_BASE_URL = "http://localhost:4000";

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error((data as ApiError).message || "An error occurred");
  }

  return data as T;
}

export async function getProducts(): Promise<Product[]> {
  return apiFetch<Product[]>("/products");
}

export async function getCart(): Promise<Cart> {
  return apiFetch<Cart>("/cart");
}

export async function checkout(): Promise<CheckoutResponse> {
  return apiFetch<CheckoutResponse>("/cart/checkout", {
    method: "POST",
  });
}
