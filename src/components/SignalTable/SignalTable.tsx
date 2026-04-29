import { useState } from "react";
import type { Signal } from "../../types/signal";
import { ArrowUpRight, ArrowDownRight, Trash } from "lucide-react";
import DeleteConfirmDialog from "../common/DeleteConfirmDialog";
import { deleteSignal } from "@/api/signalApi";

interface Props {
  signals: Signal[];
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "TARGET_HIT":
      return "text-green-600";
    case "STOPLOSS_HIT":
      return "text-red-600";
    case "EXPIRED":
      return "text-gray-500";
    default:
      return "text-yellow-600";
  }
};

const formatTimeRemaining = (expiryTime: string) => {
  const expiry = new Date(expiryTime).getTime();
  const now = Date.now();
  const diff = expiry - now;

  if (diff <= 0) {
    return "Expired";
  }

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0) {
    return `${hours}h ${remainingMinutes}m`;
  }

  return `${remainingMinutes}m`;
};

export default function SignalTable({ signals }: Props) {
  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);
  const [open, setOpen] = useState(false);

  const handleConfirm = async () => {
    try {
      await deleteSignal(selectedSignal?.id || "");   // ✅ API call
      setOpen(false);           // close modal
      fetchSignals();           // refresh table
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div className="overflow-x-auto">
      {signals?.length > 0 ? (
        <table className="w-full text-sm">
          <thead className="text-gray-600 border-b border-gray-300">
            <tr>
              <th className="text-left py-3">Symbol</th>
              <th>Direction</th>
              <th>Entry</th>
              <th>Target</th>
              <th>Stop</th>
              <th>Current Price</th>
              <th>Time Remaining</th>
              <th>ROI %</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {signals.map((s) => (
              <tr
                key={s.id}
                className="border-b border-gray-300 hover:bg-gray-100 transition"
              >
                <td className="py-3 font-medium">{s.symbol}</td>

                {/* Direction */}
                <td className="text-center">
                  <span
                    className={`flex items-center justify-center gap-1 ${s.direction === "BUY"
                      ? "text-green-600"
                      : "text-red-600"
                      }`}
                  >
                    {s.direction === "BUY" ? (
                      <ArrowUpRight size={16} />
                    ) : (
                      <ArrowDownRight size={16} />
                    )}
                    {s.direction}
                  </span>
                </td>

                <td className="text-center">{s.entry_price}</td>
                <td className="text-center">{s.target_price}</td>
                <td className="text-center">{s.stop_loss}</td>
                <td className="text-center">{s.current_price != null ? s.current_price.toFixed(2) : "--"}</td>
                <td className="text-center">{formatTimeRemaining(s.expiry_time)}</td>

                {/* ROI */}
                <td className="text-center">
                  {s?.roi ? `${s.roi}%` : "--"}
                </td>

                {/* Status */}
                <td
                  className={`text-center font-medium ${getStatusColor(
                    s.status
                  )}`}
                >
                  {s.status}
                </td>
                <td
                  className={`font-medium `}
                >
                  <div className={`flex items-center justify-center gap-1 text-gray-500`} >

                    <Trash className={"stroke-red-500  cursor-pointer"} size={18} onClick={() => {
                      setSelectedSignal(s);
                      setOpen(true);
                    }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>) : <div>No signals found.</div>}
      <DeleteConfirmDialog open={open} onConfirm={handleConfirm} onOpenChange={() => {
        setOpen(false);
      }} />
    </div>
  );
}

function fetchSignals() {
  throw new Error("Function not implemented.");
}
