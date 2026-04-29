import { z } from "zod";

export const signalSchema = z
  .object({
    symbol: z.string().min(3, "Symbol is required"),
    direction: z.enum(["BUY", "SELL"]),
    entry_price: z.coerce.number().positive("Entry must be positive"),
    stop_loss: z.coerce.number().positive("Stop loss must be positive"),
    target_price: z.coerce.number().positive("Target must be positive"),
    entry_time: z.string().min(1, "Entry time required"),
    expiry_time: z.string().min(1, "Expiry time required"),
  })
  .refine((data) => new Date(data.expiry_time) > new Date(data.entry_time), {
    message: "Expiry must be after entry time",
    path: ["expiry_time"],
  })
  .refine((data) => {
    if (data.direction === "BUY") {
      return (
        data.stop_loss < data.entry_price &&
        data.target_price > data.entry_price
      );
    }
    return (
      data.stop_loss > data.entry_price &&
      data.target_price < data.entry_price
    );
  }, {
    message: "Invalid price relationship for BUY/SELL",
    path: ["stop_loss"],
  });

export type SignalFormData = z.infer<typeof signalSchema>;