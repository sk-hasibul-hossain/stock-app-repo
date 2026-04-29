import { RefreshCcw, Plus } from "lucide-react";
import { useState } from "react";
import { useSignals } from "../../hooks/useSignals";
import useAutoRefresh from "../../hooks/useAutoRefresh";
import SignalTable from "../../components/SignalTable/SignalTable";
import SignalModal from "../../components/ui/Modal";
import SignalForm from "../../components/SignalForm/SignalForm";

export default function Dashboard() {
    const { signals, loading, fetchSignals } = useSignals();
    const [open, setOpen] = useState(false);

    useAutoRefresh(fetchSignals, 15000);

    return (
        <div className="min-h-screen bg-white text-gray-900 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold">
                    Trading Signal Dashboard
                </h1>

                <div className="flex gap-3">
                    <button
                        onClick={() => setOpen(true)}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                    >
                        <Plus size={16} />
                        Add Signal
                    </button>

                    <button
                        onClick={fetchSignals}
                        className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                    >
                        <RefreshCcw size={16} />
                        Refresh
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <StatCard title="Total Signals" value={signals.length} />
                <StatCard title="Open" value={signals.filter(s => s.status === "OPEN").length} />
                <StatCard title="Target Hit" value={signals.filter(s => s.status === "TARGET_HIT").length} />
                <StatCard title="Stopped" value={signals.filter(s => s.status === "STOPLOSS_HIT").length} />
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-xl p-6">
                {loading ? <p>Loading...</p> : <SignalTable signals={signals} />}
            </div>

            {/* Modal */}
            <SignalModal open={open} customClass={`!max-w-2xl`} onOpenChange={() => setOpen(false)} title="Create Signal">
                <SignalForm
                    onSuccess={() => {
                        setOpen(false);
                        fetchSignals(); // refresh after create
                    }}
                    onCancel={() => setOpen(false)}
                />
            </SignalModal>

        </div>
    );
}

function StatCard({ title, value }: { title: string; value: number }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
            <p className="text-gray-600">{title}</p>
            <h2 className="text-xl font-semibold">{value}</h2>
        </div>
    );
}