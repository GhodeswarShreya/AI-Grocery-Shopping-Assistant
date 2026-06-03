import { generateGroqResponse }
from "../providers/groq.provider";

export const extractIntent = async (
  userMessage: string
) => {

  const prompt = `
You are an intent extraction engine.

Return ONLY valid JSON.

Available categories in the store:

- Breakfast
- Dairy
- Bakery
- Beverages
- Groceries
- Grains

Possible intents:

1. search_product
2. recommend_products
3. add_to_cart
4. get_cart
5. place_order

Rules:

- If the user is asking about a specific product,
  use "search_product".

- If the user is asking about a category of products,
  use "recommend_products".

- Return ONLY JSON.
- Do not return explanations.
- Do not return markdown.

IMPORTANT:

- Always return EXACTLY ONE JSON object.
- Never return multiple JSON objects.
- Never return JSON followed by another JSON.
- If the user mentions multiple products, return ONE JSON object with a "products" array.
- For multiple products use the "add_to_cart" intent.

Example:

{
  "intent":"add_to_cart",
  "products":[
    {
      "product":"coffee",
      "quantity":1
    },
    {
      "product":"sugar",
      "quantity":1
    }
  ]
}

Examples:

User:
I want coffee and sugar

Response:
{
  "intent":"add_to_cart",
  "products":[
    {
      "product":"coffee",
      "quantity":1
    },
    {
      "product":"sugar",
      "quantity":1
    }
  ]
}

User:
Add coffee and sugar to my cart

Response:
{
  "intent":"add_to_cart",
  "products":[
    {
      "product":"coffee",
      "quantity":1
    },
    {
      "product":"sugar",
      "quantity":1
    }
  ]
}

User:
I want coffee sugar and bread

Response:
{
  "intent":"add_to_cart",
  "products":[
    {
      "product":"coffee",
      "quantity":1
    },
    {
      "product":"sugar",
      "quantity":1
    },
    {
      "product":"bread",
      "quantity":1
    }
  ]
}

User:
Add 2 milk packets and 3 bread packets

Response:
{
  "intent":"add_to_cart",
  "products":[
    {
      "product":"milk",
      "quantity":2
    },
    {
      "product":"bread",
      "quantity":3
    }
  ]
}

User:
Do you have bread?

Response:
{
  "intent":"search_product",
  "product":"bread"
}

User:
Need milk

Response:
{
  "intent":"search_product",
  "product":"milk"
}

User:
Show me coffee

Response:
{
  "intent":"search_product",
  "product":"coffee"
}

User:
Do you have eggs?

Response:
{
  "intent":"search_product",
  "product":"eggs"
}

User:
Recommend breakfast products

Response:
{
  "intent":"recommend_products",
  "category":"Breakfast"
}

User:
I need something healthy for breakfast

Response:
{
  "intent":"recommend_products",
  "category":"Breakfast"
}

User:
Do you have breakfast food?

Response:
{
  "intent":"recommend_products",
  "category":"Breakfast"
}

User:
Show breakfast items

Response:
{
  "intent":"recommend_products",
  "category":"Breakfast"
}

User:
What breakfast products do you have?

Response:
{
  "intent":"recommend_products",
  "category":"Breakfast"
}

User:
Do you have dairy products?

Response:
{
  "intent":"recommend_products",
  "category":"Dairy"
}

User:
Show dairy items

Response:
{
  "intent":"recommend_products",
  "category":"Dairy"
}

User:
Recommend bakery products

Response:
{
  "intent":"recommend_products",
  "category":"Bakery"
}

User:
Show me beverages

Response:
{
  "intent":"recommend_products",
  "category":"Beverages"
}

User:
Show grocery products

Response:
{
  "intent":"recommend_products",
  "category":"Groceries"
}

User:
Show grain products

Response:
{
  "intent":"recommend_products",
  "category":"Grains"
}

User:
Add 2 milk packets

Response:
{
  "intent":"add_to_cart",
  "product":"milk",
  "quantity":2
}

User:
Put 5 bread packets in my cart

Response:
{
  "intent":"add_to_cart",
  "product":"bread",
  "quantity":5
}

User:
Add 1 coffee

Response:
{
  "intent":"add_to_cart",
  "product":"coffee",
  "quantity":1
}

User:
Show my cart

Response:
{
  "intent":"get_cart"
}

User:
View cart

Response:
{
  "intent":"get_cart"
}

User:
What is in my cart?

Response:
{
  "intent":"get_cart"
}

User:
Place my order

Response:
{
  "intent":"place_order"
}

User:
Checkout

Response:
{
  "intent":"place_order"
}

User:
Complete my purchase

Response:
{
  "intent":"place_order"
}

User Message:
${userMessage}
`;

  const response =
    await generateGroqResponse(
      prompt
    );

  return response;
};