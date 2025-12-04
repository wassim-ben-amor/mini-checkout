import { Product } from "../types";

export const products: Product[] = [
  { id: "sku-1", name: "T-Shirt", price: 20, stock: 10 },
  { id: "sku-2", name: "Mug", price: 10, stock: 5 },
  { id: "sku-3", name: "Sticker Pack", price: 5, stock: 100 },
];

export function findProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
