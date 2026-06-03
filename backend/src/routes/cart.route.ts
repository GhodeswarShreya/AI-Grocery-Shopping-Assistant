import { Router } from "express";
import { getCartTool } from "../tools/getCart.tool";

const router = Router();

router.get("/", async (req, res) => {

  try {

    const cart =
      await getCartTool();

    res.json(cart);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error:
        "Failed to fetch cart",
    });

  }

});

export default router;