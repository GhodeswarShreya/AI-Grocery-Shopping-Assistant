import { searchProductTool }
from "../tools/searchProduct.tool";

import { extractIntent }
from "../services/intent.service";

import {
  recommendProductsTool
}
from "../tools/recommendProducts.tool";

import {
  addToCartTool
}
from "../tools/addToCart.tool";

import {
  getCartTool
}
from "../tools/getCart.tool";

import {
  placeOrderTool
}
from "../tools/placeOrder.tool";

import {
  generateResponse
}
from "../services/response.service";

export const productAgent = async (
  userMessage: string
) => {

  const intentResponse =
    await extractIntent(
      userMessage
    );

  if (!intentResponse) {
    return {
      toolUsed: null,
      reply:
        "I could not understand your request.",
      data: [],
    };
  }

let parsed;

try {

  parsed =
    JSON.parse(
      intentResponse
    );

} catch (error) {

  console.error(
    "Invalid JSON:",
    intentResponse
  );

  return {
    toolUsed: null,
    data: [],
  };

}
  console.log(
    "INTENT:",
    parsed
  );

  // ==========================
  // Recommend Products
  // ==========================

  if (
    parsed.intent ===
    "recommend_products"
  ) {

    const products =
      await recommendProductsTool(
        parsed.category
      );

    const reply =
      await generateResponse(
        userMessage,
        products
      );

    return {
      toolUsed:
        "RecommendProductsTool",

      reply,

      category:
        parsed.category,

      data:
        products,
    };

  }

  // ==========================
  // Place Order
  // ==========================

  if (
    parsed.intent ===
    "place_order"
  ) {

    const result =
      await placeOrderTool();

    const reply =
      await generateResponse(
        userMessage,
        result
      );

    return {
      toolUsed:
        "PlaceOrderTool",

      reply,

      result,
    };

  }

  // ==========================
  // Get Cart
  // ==========================

  if (
    parsed.intent ===
    "get_cart"
  ) {

    const cart =
      await getCartTool();

    const reply =
      await generateResponse(
        userMessage,
        cart
      );

    return {
      toolUsed:
        "GetCartTool",

      reply,

      data:
        cart,
    };

  }

  // ==========================
  // Add To Cart
  // ==========================

if (
  parsed.intent ===
  "add_to_cart"
) {

  const results = [];

  // Multi-product format
  if (
    parsed.products &&
    Array.isArray(
      parsed.products
    )
  ) {

    for (
      const item
      of parsed.products
    ) {

      const result =
        await addToCartTool(
          item.product,
          item.quantity || 1
        );

      results.push(result);

    }

  }

  // Single-product format
  else if (
    parsed.product
  ) {

    const result =
      await addToCartTool(
        parsed.product,
        parsed.quantity || 1
      );

    results.push(result);

  }

  const reply =
    await generateResponse(
      userMessage,
      results
    );
console.log(
  "RESULTS:",
  results
);

console.log(
  "REPLY:",
  reply
);
  return {
    toolUsed:
      "AddToCartTool",

    reply,

    results,
  };

}

  // ==========================
  // Search Product
  // ==========================

  if (
    parsed.intent ===
    "search_product"
  ) {

    const products =
      await searchProductTool(
        parsed.product
      );

    const reply =
      await generateResponse(
        userMessage,
        products
      );

    return {
      toolUsed:
        "SearchProductTool",

      reply,

      extractedProduct:
        parsed.product,

      data:
        products,
    };

  }

  return {
    toolUsed: null,
    reply:
      "I could not process your request.",
    data: [],
  };

};