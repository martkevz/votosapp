import { Vote, BadgeDollarSign } from "lucide-react";
import type { MovementType } from "../../../shared/constants/MovementType";

interface VoteSummaryProps {
    votes: number;
    total: number;
    mode: MovementType;
}

const VoteSummary = ({
    votes,
    total,
    mode,
}: VoteSummaryProps) => {

    return (

        <section className="rounded-2xl bg-white/5 p-5">

            <h3 className="mb-4 font-semibold text-[var(--gold)]">
                Resumen
            </h3>

            <div className="space-y-3">

                <div className="flex items-center justify-between">

                    <div className="flex items-center gap-2">
                        <Vote size={18} className="text-[var(--purple)]"/>

                        <span>
                            {mode === "ADD"
                                ? "Votos registrados"
                                : "Votos eliminados"}
                        </span>
                    </div>

                    <strong>
                        {votes}
                    </strong>

                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <BadgeDollarSign size={18} className="text-[var(--teal)]"/>

                        <span>
                            {mode === "SUBTRACT"
                                ? "Total"
                                : "Descuento"}
                        </span>
                    </div>

                    <strong>
                        ${total.toFixed(2)}
                    </strong>
                </div>

            </div>

        </section>

    );

};

export default VoteSummary;