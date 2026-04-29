import axios from "axios";

export async function getCurrentPrice(symbol) {
  try {
    const url = `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`;
    const response = await axios.get(url);
    return parseFloat(response.data.price);
  } catch (err) {
    console.error("Binance API error:", err.message);
    return null; // or fallback
  }
}
