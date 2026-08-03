import { Pencil, Plus, Minus, Trash2 } from "lucide-react";

interface ParticipantActionsProps {
    onEdit?: () => void;
    onAddVote?: () => void;
    onRemoveVote?: () => void;
    onDelete?: () => void;
}

const ParticipantActions = ({
    onEdit,
    onAddVote,
    onRemoveVote,
    onDelete,
}: ParticipantActionsProps) => {
    const buttonStyle =
        "group relative rounded-xl border border-white/10 bg-white/5 p-2 transition-all duration-300 hover:scale-105 hover:border-[var(--purple)] hover:bg-white/10";

    return (
        <div className="flex items-center gap-3">

            {/* Editar */}
            <button
                onClick={onEdit}
                className={buttonStyle}
            >
                <Pencil size={18} />

                <span
                    className="
                        pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg
                        bg-[var(--surface)] px-3 py-1 text-xs opacity-0 transition-opacity group-hover:opacity-100">
                    Editar
                </span>
            </button>

            {/* Sumar */}
            <button
                onClick={onAddVote}
                className={buttonStyle}
            >
                <Plus size={18} />

                <span
                    className="
                        pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg
                        bg-[var(--surface)] px-3 py-1 text-xs opacity-0 transition-opacity group-hover:opacity-100">
                    Registrar voto
                </span>
            </button>

            {/* Restar */}
            <button
                onClick={onRemoveVote}
                className={buttonStyle}
            >
                <Minus size={18} />

                <span
                    className="
                        pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--surface)]
                        px-3 py-1 text-xs opacity-0 transition-opacity group-hover:opacity-100">
                    Restar voto
                </span>
            </button>

            {/* Eliminar */}
            <button
                onClick={onDelete}
                className={buttonStyle}
            >
                <Trash2 size={18} />

                <span
                    className="
                        pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--surface)]
                        px-3 py-1 text-xs opacity-0 transition-opacity group-hover:opacity-100">
                    Eliminar participante
                </span>
            </button>

        </div>
    );
};

export default ParticipantActions;