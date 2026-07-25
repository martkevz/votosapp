import ParticipantActions from "./ParticipantActions";

import {
    Vote,
    BadgeDollarSign,
} from "lucide-react";

interface ParticipantCardProps {
    name: string;
    grade: string;
    votes: number;
    amount: number;

    onEdit?: () => void;
    onAddVote?: () => void;
    onRemoveVote?: () => void;
}

const ParticipantCard = ({
    name,
    grade,
    votes,
    amount,
    onEdit,
    onAddVote,
    onRemoveVote,
}: ParticipantCardProps) => {

    return (

        <article
            className="rounded-2xl border border-white/10 bg-[var(--surface)] p-6 transition-all
                duration-300 hover:border-[var(--purple)] hover:shadow-[0_0_25px_rgba(157,78,221,.15)]">

            <div className="flex items-center justify-between">

                {/* Información */}
                <div>
                    <h3
                        className="text-xl font-semibold text-[var(--gold)]">
                        {name}
                    </h3>

                    <p className="mt-1 text-white/60">
                        {grade}
                    </p>

                    <div className="mt-5 space-y-3">
                        <div className="flex items-center gap-2">
                            <Vote size={18} className="text-[var(--purple)]"
                            />
                            <span className="font-medium"> {votes} votos</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <BadgeDollarSign size={18} className="text-[var(--teal)]"
                            />

                            <span className="font-medium">
                                ${amount.toFixed(2)} recaudados
                            </span>
                        </div>
                    </div>

                </div>

                {/* Botones */}
                <ParticipantActions
                    onEdit={onEdit}
                    onAddVote={onAddVote}
                    onRemoveVote={onRemoveVote}
                />
            </div>
        </article>
    );
};

export default ParticipantCard;