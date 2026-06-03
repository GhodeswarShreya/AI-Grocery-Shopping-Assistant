import { Request, Response } from "express";
import { productAgent } from "../agent/productAgent";

export const chatWithAI = async (
  req: Request,
  res: Response
) => {

  try {

    const { message } = req.body;

    const result =
      await productAgent(message);


      console.log(result);
    res.json(result);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error:
        "Something went wrong",
    });

  }

};