import type { VoteInputMode } from "../../../types/VoteInputMode";

interface VoteInputModeSelectorProps {
    value: VoteInputMode;
    onChange: (mode: VoteInputMode) => void;

}

const VoteInputModeSelector = ({
    value,
    onChange,
}: VoteInputModeSelectorProps) => {

    return (

        <div>

            <p className="mb-3 text-sm text-white/70">Tipo de registro</p>
            
            <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[var(--surface)]">

                <button
                    onClick={() => onChange("money")}

                    className={`flex-1 py-3 font-semibold transition-all
                        ${
                            value === "money"
                                ? "bg-[var(--purple)] text-white"
                                : "text-white/70 hover:bg-white/5"
                        }
                    `}
                >
                    💵 Dinero
                </button>

                <button
                    onClick={() => onChange("votes")}

                    className={`flex-1 py-3 font-semibold transition-all
                        ${
                            value === "votes"
                                ? "bg-[var(--purple)] text-white"
                                : "text-white/70 hover:bg-white/5"
                        }
                    `}
                >
                    🗳️ Votos
                </button>
            </div>

        </div>
    );
};

export default VoteInputModeSelector;