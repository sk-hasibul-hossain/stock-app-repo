import { pool } from "../config/db.js";

const formatDate = (iso) => {
  return new Date(iso).toISOString().slice(0, 19).replace("T", " ");
};

export const create = async (signal) => {
  const query = `
    INSERT INTO signals 
    (symbol, direction, entry_price, stop_loss, target_price, entry_time, expiry_time, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    signal.symbol,
    signal.direction,
    signal.entry_price,
    signal.stop_loss,
    signal.target_price,
    formatDate(signal.entry_time),
    formatDate(signal.expiry_time),
    "OPEN",
  ];

  const [result] = await pool.execute(query, values);
  return result.insertId;
};

export const findAll = async () => {
  const [rows] = await pool.execute(
    "SELECT * FROM signals ORDER BY created_at DESC",
  );
  return rows;
};

export const findById = async (id) => {
  const [rows] = await pool.execute("SELECT * FROM signals WHERE id = ?", [id]);
  return rows[0];
};

export const deleteById = async (id) => {
  await pool.execute("DELETE FROM signals WHERE id = ?", [id]);
};

export const updateStatus = async (id, status, roi) => {
  await pool.execute(
    "UPDATE signals SET status = ?, realized_roi = ? WHERE id = ?",
    [status, roi, id],
  );
};
