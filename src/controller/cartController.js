import pool from "../config/db.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    await pool.query(
      "INSERT INTO cart(user_id,product_id,quantity) VALUES(?,?,?)",
      [req.user.id, productId, quantity]
    );

    res.status(201).json({
      success: true,
      message: "Added to cart",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCart = async (req, res) => {
  try {
    const [cartItems] = await pool.query(
      `SELECT cart.id, products.name, products.price, cart.quantity
       FROM cart
       JOIN products ON cart.product_id = products.id
       WHERE cart.user_id = ?`,
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      cartItems,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};