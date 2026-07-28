import { Minus, Plus } from "lucide-react";
import type { VoteInputMode } from "../../../types/VoteInputMode";
import type { MovementType } from "../../constants/MovementType";

interface QuantitySelectorProps {
    value: number;
    onChange: (value: number) => void;
    mode: MovementType;
    inputMode: VoteInputMode;
    hasError?: boolean;
}

const QuantitySelector = ({
    value,
    onChange,
    mode,
    inputMode,
    hasError,
}: QuantitySelectorProps) => {

    const decrease = () => {
        if (value > 1) {
            onChange(value - 1);
        }
    };

    const increase = () => {
        onChange(value + 1);
    };

    return (

        <div className="flex items-center justify-center gap-5">

            {mode === "SUBTRACT" && (

            <button
                onClick={decrease}
                className="rounded-xl bg-[var(--surface)] p-3 transition hover:bg-white/10">
                <Minus />
            </button>

        )}

            <input
                type="number"
                step={inputMode === "money" ? "0.01" : "1"}
                min={inputMode === "money" ? "0.01" : "1"}
                value={value === 0 ? "" : value}
                onChange={(e) => {

                const value = e.target.value;

                if (value === "") {
                    onChange(0);
                    return;
                }

                const number = Number(value);

                if (number < 0) return;

                if (inputMode === "votes") {
                    onChange(Math.floor(number));
                } else {
                    onChange(number);
                }
            }}
                className={`w-32 rounded-xl bg-[var(--background)] py-2 text-center text-2xl
                    font-bold text-[var(--gold)] outline-none transition-all duration-200
                    ${
                        hasError
                            ? "border border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.35)] focus:border-red-500"
                            : "border border-white/10 focus:border-[var(--purple)]"
                    }
                `}/>

            {mode === "ADD" && (
                <button
                    onClick={increase}
                    className="rounded-xl bg-[var(--teal)] p-3 text-[var(--background)] transition-all hover:scale-105">
                    <Plus />
                </button>

            )}
        </div>
    );
};

export default QuantitySelector;