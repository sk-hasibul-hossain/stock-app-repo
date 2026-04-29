import { useEffect, useState, useCallback } from "react";
import { getSignals } from "../api/signalApi";
import type { Signal } from "../types/signal";

export const useSignals = () => {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchSignals = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getSignals();
      setSignals(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []); // ✅ important

  useEffect(() => {
    fetchSignals();
  }, [fetchSignals]); // ✅ now safe

  return { signals, loading, fetchSignals };
};