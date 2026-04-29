import mysql from "mysql2/promise";

const {
  DB_HOST = "localhost",
  DB_PORT = "3306",
  DB_USER = "root",
  DB_PASSWORD = "",
  DB_NAME,
  DB_CONNECTION_LIMIT = "10",
} = process.env;

if (!DB_NAME) {
  throw new Error("Missing DB_NAME in environment variables");
}

export const pool = mysql.createPool({
  host: DB_HOST,
  port: Number(DB_PORT),
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: Number(DB_CONNECTION_LIMIT),
  queueLimit: 0,
});

export const testDatabaseConnection = async () => {
  const [rows] = await pool.query("SELECT 1 AS connected");
  return rows[0];
};
