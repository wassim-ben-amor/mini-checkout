import express from "express";
import cors from "cors";
import productsRouter from "./routes/products";
import cartRouter from "./routes/cart";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/products", productsRouter);
app.use("/cart", cartRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
