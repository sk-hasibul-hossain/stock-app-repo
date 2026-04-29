import {
  create,
  deleteById,
  findAll,
  findById,
} from "../models/signal.model.js";
import {
  validateSignal,
  calculateROI,
  determineStatus,
} from "../services/signal.service.js";
import { getCurrentPrice } from "../utils/binance.js";

export const createSignal = async (req, res) => {
  try {
    validateSignal(req.body);

    const id = await create(req.body);

    res.status(201).json({
      message: "Signal created",
      id,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getAllSignals = async (_req, res) => {
  try {
    const signals = await findAll();

    const enrichedSignals = await Promise.all(
      signals.map(async (signal) => {
        const currentPrice = await getCurrentPrice(signal.symbol);

        const roi = calculateROI(signal, currentPrice);

        const status = determineStatus(signal, currentPrice);
        const { entry_price, target_price, stop_loss } = signal;

        return {
          ...signal,
          entry_price: parseFloat(entry_price)?.toFixed(2),
          target_price: parseFloat(target_price)?.toFixed(2),
          stop_loss: parseFloat(stop_loss)?.toFixed(2),
          current_price: currentPrice,
          roi,
          status,
        };
      }),
    );
    res.json(enrichedSignals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSignalById = async (req, res) => {
  try {
    const signal = await findById(req.params.id);

    if (!signal) {
      return res.status(404).json({ error: "Signal not found" });
    }

    res.json(signal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteSignal = async (req, res) => {
  try {
    await deleteById(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
