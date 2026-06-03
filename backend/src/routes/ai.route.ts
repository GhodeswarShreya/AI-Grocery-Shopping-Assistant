import { productAgent } from "../agent/productAgent";
import { Router } from "express";
import { chatWithAI } from "../controllers/ai.controller";
import { askAI } from "../services/ai.service";
import { extractIntent }
from "../services/intent.service";
const router = Router();

router.get("/chat", async (req, res) => {
  const reply = await askAI("Hello");

  res.json({
    reply,
  });
});

router.get(
  "/intent-test",
  async (req, res) => {

    const message =
      req.query.message as string;

    const result =
      await extractIntent(message);

    res.json({
      result
    });

  }
);

router.get(
  "/agent-test",
  async (req, res) => {

    const result =
      await productAgent(req.query.message as string);

    res.json(result);

  }
);

router.post(
  "/chat",
  chatWithAI
);



router.get(
  "/chat-test",
  async (req, res) => {

    const result =
      await productAgent(
        "Add 2 milk packets"
      );

    res.json(result);

  }
);

export default router;