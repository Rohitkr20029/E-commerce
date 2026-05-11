import pool from "../config/db.js";

export const createOrder = async (req, res) => {
  try {
    const { total_price } = req.body;

    const [result] = await pool.query(
      `INSERT INTO orders(user_id,total_price,payment_status,order_status)
       VALUES(?,?,?,?)`,
      [req.user.id, total_price, "pending", "processing"]
    );

    res.status(201).json({
      success: true,
      orderId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};