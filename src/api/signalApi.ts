import client from "./client";
import type { Signal } from "../types/signal";

export const getSignals = async (): Promise<Signal[]> => {
  const res = await client.get("/signals");
  return res.data;
};

export const createSignal = async (
  data: Partial<Signal>
): Promise<Signal> => {
  const res = await client.post("/signals", data);
  return res.data;
};

export const deleteSignal = async (id: string) => {
  return client.delete(`/signals/${id}`);
};

export const getSignalStatus = async (id: string) => {
  const res = await client.get(`/signals/${id}/status`);
  return res.data;
};