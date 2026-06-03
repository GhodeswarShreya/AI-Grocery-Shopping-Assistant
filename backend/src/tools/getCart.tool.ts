import pool from "../config/db";

export const getCartTool = async () => {

  const result = await pool.query(
    `
    SELECT
      p.name,
      p.price,
      c.quantity,
      (p.price * c.quantity) AS total_price
    FROM cart c
    JOIN products p
      ON c.product_id = p.id
    `
  );

  const cartItems = result.rows;

  const grandTotal =
    cartItems.reduce(
      (sum, item) =>
        sum +
        Number(item.total_price),
      0
    );

  return {
    items: cartItems,
    grandTotal,
  };
};