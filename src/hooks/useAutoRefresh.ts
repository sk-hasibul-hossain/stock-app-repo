import { useEffect } from "react";

const useAutoRefresh = (callback: () => void, delay = 15000) => {
  useEffect(() => {
    const interval = setInterval(callback, delay);
    return () => clearInterval(interval);
  }, [callback, delay]);
};

export default useAutoRefresh;