import pool from "../config/db";

export const getAllProducts = async () => {
  const result = await pool.query(
    "SELECT * FROM products"
  );

  return result.rows;
};