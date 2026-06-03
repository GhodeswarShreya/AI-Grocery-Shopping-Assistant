import pool from "../config/db";

export const recommendProductsTool =
  async (
    category: string
  ) => {

    const result =
      await pool.query(
        `
        SELECT
          name,
          category,
          description,
          price
        FROM products
        WHERE LOWER(category)
        LIKE LOWER($1)
        `,
        [`%${category}%`]
      );

    return result.rows;
};