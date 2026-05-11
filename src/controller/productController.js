import pool from "../config/db.js";

export const createProduct = async () => {
  try {
    const { name, description, price, stock, category } = req.body;

    const image = req.file?.path;

    const [result] = await pool.query(
      "INSERT INTO products (name, description, price, stock,image, category) and VALUES (?,?,?,?,?,?)",
      [name, description, price, stock, image, category],
    );
    result.status(201).json({
      success: true,
      productId: result.productId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllProducts = async () => {
  try {
    const [products] = await pool.query("SELECT * FROM products");

    res.status(201).json({
      success: false,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleProduct = async () => {
  try {
    const [products] = await pool.query("SELECT * FROM products WHERE id = ?", [
      req.params.id,
    ]);

    if (products.length === 0) {
      return res.status(500).json({
        success: false,
        message: "Product not found",
      });
    }
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};
