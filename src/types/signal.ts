export type Direction = "BUY" | "SELL";

export type SignalStatus =
  | "OPEN"
  | "TARGET_HIT"
  | "STOPLOSS_HIT"
  | "EXPIRED";

export interface Signal {
  id: string;
  symbol: string;
  direction: Direction;
  entry_price: number;
  stop_loss: number;
  target_price: number;
  entry_time: string;
  expiry_time: string;
  created_at: string;
  status: SignalStatus;
  roi?: number | null;

  // frontend extra
  current_price?: number;
}