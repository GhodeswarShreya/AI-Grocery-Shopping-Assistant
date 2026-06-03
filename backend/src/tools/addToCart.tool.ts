import pool from "../config/db";

export const addToCartTool =
  async (
    productName: string,
    quantity: number
  ) => {

    const productResult =
      await pool.query(
        `
        SELECT *
        FROM products
        WHERE LOWER(name)
        LIKE LOWER($1)
        `,
        [`%${productName}%`]
      );

    if (
      productResult.rows.length === 0
    ) {

      return {
        success: false,
        message:
          "Product not found",
      };

    }

    const product =
      productResult.rows[0];

    if (
      quantity >
      product.stock
    ) {

      return {
        success: false,
        message:
          `Only ${product.stock} available`,
      };

    }

    await pool.query(
      `
      INSERT INTO cart
      (
        product_id,
        quantity
      )
      VALUES
      ($1,$2)
      `,
      [
        product.id,
        quantity,
      ]
    );

    return {
      success: true,
      product:
        product.name,
      quantity,
    };
};