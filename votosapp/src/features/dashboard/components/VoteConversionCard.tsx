import type { VoteInputMode } from "../../../types/VoteInputMode";

interface VoteConversionCardProps {
    inputMode: VoteInputMode;
    votes: number;
    total: number;
}

const VoteConversionCard = ({
    inputMode,
    votes,
    total,
}: VoteConversionCardProps) => {

    return (

        <section className="rounded-2xl border border-white/10 bg-white/5 p-5">

            <h3 className="text-sm font-medium text-white/60">Equivalencia</h3>

            <p className="mt-3 text-xl font-bold text-[var(--gold)]">
                {
                    inputMode === "votes"
                        ? `💰 $${total.toFixed(2)}`
                        : `🗳️ ${votes} votos`
                }
            </p>

        </section>
    );
};

export default VoteConversionCard;