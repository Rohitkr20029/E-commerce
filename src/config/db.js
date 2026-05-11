import dotenv from "dotenv";
dotenv.config();

import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function checkConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("DB Connected !!!");
    connection.release();
  } catch (error) {
    console.log("DB is not Connected !!!", error);
  }
}

checkConnection();

export default pool;
