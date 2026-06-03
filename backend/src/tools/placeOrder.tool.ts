
console.log("PLACE ORDER TOOL CALLED");
import pool from "../config/db";

export const placeOrderTool = async () => {

  const client =
    await pool.connect();

  try {

    await client.query("BEGIN");

    const cartResult =
      await client.query(
        `
        SELECT
          c.product_id,
          c.quantity,
          p.price,
          p.stock,
          p.name
        FROM cart c
        JOIN products p
          ON c.product_id = p.id
        `
      );

    const cartItems =
      cartResult.rows;

    if (
      cartItems.length === 0
    ) {

      throw new Error(
        "Cart is empty"
      );

    }

    let totalAmount = 0;

    for (
      const item
      of cartItems
    ) {

      if (
        item.quantity >
        item.stock
      ) {

        throw new Error(
          `Only ${item.stock} ${item.name} available`
        );

      }

      totalAmount +=
        Number(item.price) *
        item.quantity;
    }

    const orderResult =
      await client.query(
        `
        INSERT INTO orders
        (
          total_amount
        )
        VALUES
        ($1)
        RETURNING *
        `,
        [totalAmount]
      );

    const order =
      orderResult.rows[0];

    for (
      const item
      of cartItems
    ) {

      await client.query(
        `
        INSERT INTO order_items
        (
          order_id,
          product_id,
          quantity,
          price
        )
        VALUES
        ($1,$2,$3,$4)
        `,
        [
          order.id,
          item.product_id,
          item.quantity,
          item.price,
        ]
      );

      await client.query(
        `
        UPDATE products
        SET stock =
        stock - $1
        WHERE id = $2
        `,
        [
          item.quantity,
          item.product_id,
        ]
      );
    }

    await client.query(
      `
      DELETE FROM cart
      `
    );

    await client.query(
      "COMMIT"
    );

    return {
      success: true,
      orderId:
        order.id,
      totalAmount,
    };

  } catch (error) {

    await client.query(
      "ROLLBACK"
    );

    throw error;

  } finally {

    client.release();

  }

};