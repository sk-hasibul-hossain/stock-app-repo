export const validateSignal = (data) => {
  const {
    direction,
    entry_price,
    stop_loss,
    target_price,
    entry_time,
    expiry_time,
  } = data;

  if (new Date(expiry_time) <= new Date(entry_time)) {
    throw new Error("Expiry must be after entry time");
  }

  if (direction === "BUY") {
    if (!(stop_loss < entry_price && target_price > entry_price)) {
      throw new Error("Invalid BUY signal values");
    }
  }

  if (direction === "SELL") {
    if (!(stop_loss > entry_price && target_price < entry_price)) {
      throw new Error("Invalid SELL signal values");
    }
  }
};

export const calculateROI = (signal, currentPrice) => {
  const entry = signal.entry_price;

  if (signal.direction === "BUY") {
    return (((currentPrice - entry) / entry) * 100).toFixed(2);
  }

  return (((entry - currentPrice) / entry) * 100).toFixed(2);
};

export const determineStatus = (signal, currentPrice) => {
  const now = new Date();

  if (signal.status !== "OPEN") {
    return signal.status;
  }

  if (now > new Date(signal.expiry_time)) {
    return "EXPIRED";
  }

  if (signal.direction === "BUY") {
    if (currentPrice >= signal.target_price) return "TARGET_HIT";
    if (currentPrice <= signal.stop_loss) return "STOPLOSS_HIT";
  } else {
    if (currentPrice <= signal.target_price) return "TARGET_HIT";
    if (currentPrice >= signal.stop_loss) return "STOPLOSS_HIT";
  }

  return "OPEN";
};
