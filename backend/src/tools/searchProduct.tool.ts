import pool from "../config/db";

export const searchProductTool = async (
  productName: string
) => {

  const result = await pool.query(
    `
    SELECT
      name,
      category,
      description,
      price,
      stock
    FROM products
    WHERE LOWER(name)
    LIKE LOWER($1)
    `,
    [`%${productName}%`]
  );

  return result.rows;
};