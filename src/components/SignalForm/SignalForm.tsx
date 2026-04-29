import { memo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createSignal } from "../../api/signalApi";
import { signalSchema } from "../../schemas/signal.schema";
import type { SignalFormData } from "../../schemas/signal.schema";

import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
    ToggleGroup,
    ToggleGroupItem,
} from "../ui/toggle-group";
import { Clock } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

function SignalForm({ onSuccess, onCancel }: { onSuccess: () => void; onCancel?: () => void }) {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignalFormData>({
        resolver: zodResolver(signalSchema) as any,
        defaultValues: {
            symbol: "BTCUSDT",
            direction: "BUY",
        },
    });

    const onSubmit = async (data: SignalFormData) => {
        try {
            await createSignal({
                ...data,
                entry_time: new Date(data.entry_time).toISOString(),
                expiry_time: new Date(data.expiry_time).toISOString(),
            });
            onSuccess();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* 🔹 Row 1 */}
            <div className="grid grid-cols-2 gap-4">

                {/* SYMBOL */}
                <Controller
                    name="symbol"
                    control={control}
                    render={({ field }) => (
                        <div className="space-y-1">
                            <label className="text-sm text-gray-700">SYMBOL</label>

                            <Select
                                value={field.value}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Symbol" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="BTCUSDT">BTCUSDT</SelectItem>
                                    <SelectItem value="ETHUSDT">ETHUSDT</SelectItem>
                                </SelectContent>
                            </Select>

                            {errors.symbol && (
                                <p className="error">{errors.symbol.message}</p>
                            )}
                        </div>
                    )}
                />

                {/* DIRECTION */}
                <Controller
                    name="direction"
                    control={control}
                    render={({ field }) => (
                        <div className="space-y-1">
                            <label className="text-sm text-gray-700">DIRECTION</label>
                            <ToggleGroup
                                type="single"
                                value={field.value}
                                onValueChange={(val) => val && field.onChange(val)}
                                className="grid grid-cols-2"
                            >
                                <ToggleGroupItem
                                    value="BUY"
                                    className="data-[state=on]:bg-green-600 data-[state=on]:text-white border cursor-pointer"
                                >
                                    BUY
                                </ToggleGroupItem>

                                <ToggleGroupItem
                                    value="SELL"
                                    className="data-[state=on]:bg-red-600 data-[state=on]:text-white border cursor-pointer"
                                >
                                    SELL
                                </ToggleGroupItem>
                            </ToggleGroup>

                            {errors.direction && (
                                <p className="error">{errors.direction.message}</p>
                            )}
                        </div>
                    )}
                />
            </div>

            {/* 🔹 Row 2 */}
            <div className="grid grid-cols-3 gap-4">

                {/* ENTRY PRICE */}
                <Controller
                    name="entry_price"
                    control={control}
                    render={({ field }) => (
                        <div className="space-y-1">
                            <label className="text-sm text-gray-700">ENTRY PRICE</label>
                            <Input
                                type="number"
                                step="any"
                                value={field.value || ""}
                                onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                            {errors.entry_price && <p className="error">{errors.entry_price.message}</p>}
                        </div>
                    )}
                />

                {/* TARGET PRICE */}
                <Controller
                    name="target_price"
                    control={control}
                    render={({ field }) => (
                        <div className="space-y-1">
                            <label className="text-sm text-gray-700">TARGET PRICE</label>
                            <Input
                                type="number"
                                step="any"
                                value={field.value || ""}
                                onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                            {errors.target_price && <p className="error">{errors.target_price.message}</p>}
                        </div>
                    )}
                />

                {/* STOP LOSS */}
                <Controller
                    name="stop_loss"
                    control={control}
                    render={({ field }) => (
                        <div className="space-y-1">
                            <label className="text-sm text-gray-700">STOP LOSS</label>
                            <Input
                                type="number"
                                step="any"
                                value={field.value || ""}
                                onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                            {errors.stop_loss && <p className="error">{errors.stop_loss.message}</p>}
                        </div>
                    )}
                />
            </div>

            {/* 🔹 Row 3 */}
            <div className="grid grid-cols-2 gap-4">

                {/* ENTRY TIME */}
                <Controller
                    name="entry_time"
                    control={control}
                    render={({ field }) => (
                        <div className="space-y-1">
                            <label className="text-sm text-gray-700">ENTRY TIME</label>
                            <div className="relative">
                                <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-700" />
                                <Input type="datetime-local" className="pl-9" {...field} />
                            </div>
                            {errors.entry_time && <p className="error">{errors.entry_time.message}</p>}
                        </div>
                    )}
                />

                {/* EXPIRY TIME */}
                <Controller
                    name="expiry_time"
                    control={control}
                    render={({ field }) => (
                        <div className="space-y-1">
                            <label className="text-sm text-gray-700">EXPIRY TIME</label>
                            <div className="relative">
                                <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-700" />
                                <Input type="datetime-local" className="pl-9" {...field} />
                            </div>
                            {errors.expiry_time && <p className="error">{errors.expiry_time.message}</p>}
                        </div>
                    )}
                />
            </div>

            {/* Submit */}
            <div className="flex justify-end gap-3 pt-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    className="cursor-pointer border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white"
                >
                    {isSubmitting ? "Creating..." : "Create Signal"}
                </Button>
            </div>
        </form>
    );
}

export default memo(SignalForm)