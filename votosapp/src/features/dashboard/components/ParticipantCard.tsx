import type { Participant } from "../../../types/Participant";
import ParticipantActions from "./ParticipantActions";
import { Vote, BadgeDollarSign } from "lucide-react";

interface ParticipantCardProps extends Participant {
    onEdit?: () => void;
    onAddVote?: () => void;
    onRemoveVote?: () => void;
    onDelete?: () => void;
    showAmount?: boolean;
    showActions?: boolean;
}

const ParticipantCard = ({
    full_name,
    grade_id,
    total_votes,
    total_amount,
    onEdit,
    onAddVote,
    onRemoveVote,
    onDelete,
    showAmount = false,
    showActions = false,
}: ParticipantCardProps) => {

    return (

        <article
            className="rounded-2xl border border-white/10 bg-[var(--surface)] p-6 transition-all
                duration-300 hover:border-[var(--purple)] hover:shadow-[0_0_25px_rgba(157,78,221,.15)]">

            <div className="flex items-center justify-between">

                {/* Información */}
                <div>
                    <h3 className="text-xl font-semibold text-[var(--gold)]">{full_name}</h3>

                    <p className="mt-1 text-white/60"> {grade_id}°</p>

                    <div className="mt-5 space-y-3">
                        <div className="flex items-center gap-2">
                            <Vote size={18} className="text-[var(--purple)]" />
                            <span className="font-medium"> {total_votes} votos </span>
                        </div>

                        {showAmount && (
                            <div className="flex items-center gap-2">
                                <BadgeDollarSign size={18} className="text-[var(--teal)]" />
                                <span className="font-medium">${total_amount.toFixed(2)} recaudados</span>
                            </div>
                        )}
                    </div>

                </div>

                {/* Botones - solo si showActions es true */}
                {showActions && (
                    <ParticipantActions
                        onEdit={onEdit}
                        onAddVote={onAddVote}
                        onRemoveVote={onRemoveVote}
                        onDelete={onDelete}
                    />
                )}
            </div>
        </article>
    );
};

export default ParticipantCard;