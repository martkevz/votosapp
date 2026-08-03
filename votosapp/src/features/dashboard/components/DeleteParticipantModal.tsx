import { useEffect, useState } from "react";
import type { Participant } from "../../../types/Participant";
import { useAuth } from "../../auth/AuthContext";
import Modal from "../../../shared/components/modal/Modal";
import { useUpdateParticipant } from "../../../shared/hooks/useParticipants";

interface DeleteParticipanModalProps {
    isOpen: boolean;
    onClose: () => void;
    participant: Participant | null;
}

const DeleteParticipantModal = ({
    isOpen,
    onClose,
    participant,
}: DeleteParticipanModalProps) => {
    const [error, setError] = useState("");

    const { user } = useAuth();
    const updateParticipant = useUpdateParticipant();

    useEffect(() => {
        if (isOpen) {
            setError("");
        }
    }, [isOpen]);

    if (!isOpen || !participant) return null;

    const handleSubmit = async () => {
        if (!user) return;

        if (!participant.active) {
            setError("El usuario no está activo");
            return;
        }

        if (participant.total_votes > 0) {
            setError("No se puede eliminar un participante con votos activos.");
            return;
        }

        try {
            await updateParticipant.mutateAsync({ id: participant.id, active: false });
            onClose();
        } catch (err) {
            setError((err as Error).message);
        }
    }

    const isLoading = updateParticipant.isPending;

    return (
        <>
            <Modal
                title="Eliminar participante"
                subtitle={participant.full_name}
                isOpen={isOpen}
                onClose={onClose}
            >
                <div className="space-y-6">

                    <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4">
                        <p className="flex items-center gap-2 text-base font-medium text-yellow-300">
                            <span className="text-xl">⚠️</span>
                            ¿Quieres eliminar a este participante?
                        </p>
                        <p className="mt-2 text-sm text-yellow-200/80">
                            Esta acción desactivará al participante y no podrá volver a participar
                            hasta que sea reactivado.
                        </p>
                    </div>

                    {error && <p className="text-sm text-red-400">{error}</p>}

                    {/* Botones */}
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg px-4 py-2 text-white/70 hover:bg-white/10"
                            disabled={isLoading}
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="rounded-lg bg-[var(--purple)] px-6 py-2 font-medium text-white shadow-[0_0_20px_rgba(157,78,221,0.3)] transition hover:shadow-[0_0_30px_rgba(157,78,221,0.5)] disabled:opacity-50"
                            disabled={isLoading}
                        >
                            {isLoading ? "Eliminando..." : "Eliminar"}
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default DeleteParticipantModal;