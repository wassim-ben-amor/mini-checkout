import { Router, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { getCart, clearCart } from "../services/cartService";

const router: Router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json(getCart());
});

router.post("/checkout", (req: Request, res: Response) => {
  try {
    const cart = getCart();

    if (cart.items.length === 0) {
      res.status(400).json({ message: "Cart is empty" });
      return;
    }

    const response = { orderId: uuidv4(), cart: { ...cart } };
    clearCart();
    res.json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout failed";
    res.status(400).json({ message });
  }
});

export default router;
