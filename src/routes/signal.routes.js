import express from "express";
import {
  createSignal,
  deleteSignal,
  getAllSignals,
  getSignalById,
} from "../controllers/signal.controller.js";

const router = express.Router();

router.post("/signals", createSignal);
router.get("/signals", getAllSignals);
router.get("/signals/:id", getSignalById);
router.delete("/signals/:id", deleteSignal);

export default router;
