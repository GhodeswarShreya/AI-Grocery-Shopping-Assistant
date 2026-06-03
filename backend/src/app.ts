import testRoute from "./routes/test.route";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import productRoute
from "./routes/product.route";
import aiRoute
from "./routes/ai.route";
import cartRoute
from "./routes/cart.route";

const app = express();
app.use(cors());
app.use(express.json());

app.use(helmet());
app.use("/api", testRoute);

app.use(
  "/api/products",
  productRoute
);
app.use(
  "/api/ai",
  aiRoute
);
app.use(
  "/api/cart",
  cartRoute
);

app.get("/", (_, res) => {
    res.json({
        success: true,
        message: "Shoppers Mart API Running"
    });
});

export default app;