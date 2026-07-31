import PrimaryButton from "../../../shared/components/buttons/PrimaryButton";
import SecondaryButton from "../../../shared/components/buttons/SecondaryButton";
import type { Participant } from "../../../types/Participant";
import { GRADES, type Grade } from "../../../shared/constants/Grade";
import { useState } from "react";
import { useAddParticipant, useUpdateParticipant } from "../../../shared/hooks/useParticipants";

interface ParticipantFormProps {
    onCancel: () => void;
    mode: "create" | "edit";
    participant?: Participant;
}

const ParticipantForm = ({
    onCancel,
    mode,
    participant,
}: ParticipantFormProps) => {

    const [fullName, setFullName] = useState(participant?.full_name || "");
    const [gradeId, setGradeId] = useState<Grade>(participant?.grade_id || '1');
    const [error, setError] = useState("");

    const addParticipant = useAddParticipant();
    const updateParticipant = useUpdateParticipant();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!fullName.trim()) {
            setError("El nombre es obligatorio");
            return;
        }

        try {
            if (mode === "create") {
                await addParticipant.mutateAsync({ full_name: fullName.trim(), grade_id: gradeId });
            } else if (participant) {
                await updateParticipant.mutateAsync({ id: participant.id, full_name: fullName.trim(), grade_id: gradeId });
            }
            onCancel(); // cerrar modal
        } catch (err) {
            setError((err as Error).message);
        }
    };

    const isLoading = addParticipant.isPending || updateParticipant.isPending;

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Nombre */}
            <div>
                <label className="mb-2 block font-medium text-[var(--text)]">
                    Nombre completo
                </label>

                <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. Ana Reyes"
                    disabled={isLoading}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition 
            focus:border-[var(--purple)] focus:ring-2 focus:ring-[var(--purple)]"
                />
            </div>

            {/* Grado */}
            <div>
                <label
                    className="mb-2 block font-medium">
                    Grado
                </label>

                <select
                    value={gradeId}
                    onChange={(e) => setGradeId(e.target.value as Grade)}
                    disabled={isLoading}
                    className="
                    w-full rounded-xl border border-white/10 bg-[var(--surface)] px-4 py-3 text-[var(--text)] outline-none
                    transition focus:border-[var(--purple)] focus:ring-2 focus:ring-[var(--purple)]"
                >
                    {GRADES.map((g) => (
                        <option key={g} value={g}>{g}° Grado</option>
                    ))}
                </select>
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            {/* Botones */}
            <div className="flex justify-end gap-3 pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg px-4 py-2 text-white/70 hover:bg-white/10"
                    disabled={isLoading}
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    className="rounded-lg bg-[var(--purple)] px-6 py-2 font-medium text-white shadow-[0_0_20px_rgba(157,78,221,0.3)] transition hover:shadow-[0_0_30px_rgba(157,78,221,0.5)] disabled:opacity-50"
                    disabled={isLoading}
                >
                    {isLoading ? "Guardando..." : mode === "create" ? "Crear" : "Guardar"}
                </button>
            </div>
        </form>
    );
};

export default ParticipantForm;