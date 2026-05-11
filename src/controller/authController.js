import bcrypt from "bcrypt";
import pool from "../config/db.js";
import { generateToken } from "../utilities/generateToken.js";

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const [userExist] = await pool.query("SELECT * FROM user WHERE email = ?", [
      email,
    ]);

    if (userExist.length > 0) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      "INSERT INTO user(username, email, password) VALUES(?,?,?)",
      [username, email, hashPassword],
    );

    const token = generateToken({
      id: result.insertId,
      role: "user",
    });

    res.status(201).json({
      success: true,
      token,
      message: "Register Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const [users] = await pool.query("SELECT * FROM user WHERE email = ?", [
      email,
    ]);

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Wrong Password",
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      token,
      message: "Login Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
