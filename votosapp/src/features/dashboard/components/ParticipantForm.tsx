import PrimaryButton from "../../../shared/components/buttons/PrimaryButton";
import SecondaryButton from "../../../shared/components/buttons/SecondaryButton";
import type { Participant } from "../../../types/Participant";
import { GRADES } from "../../../shared/constants/Grade";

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
    return (
    <form className="space-y-6">

        {/* Nombre */}
        <div>
            <label className="mb-2 block font-medium text-[var(--text)]">
                Nombre del participante
            </label>

            <input
            type="text"
            placeholder="Ej. Ana Reyes"
            defaultValue={participant?.full_name}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition 
            focus:border-[var(--purple)] focus:ring-2 focus:ring-[var(--purple)]"/>
        </div>

        {/* Grado */}
        <div>
            <label
            className="mb-2 block font-medium">
                Grado
            </label>

            <select
                defaultValue={participant?.grade ?? ""}
                className="
                    w-full rounded-xl border border-white/10 bg-[var(--surface)] px-4 py-3 text-[var(--text)] outline-none
                    transition focus:border-[var(--purple)] focus:ring-2 focus:ring-[var(--purple)]">
            <option
                value=""
                disabled
                className="bg-[var(--surface)] text-[var(--text)]">
                Seleccionar grado
            </option>

        {GRADES.map((grade) => (

            <option
                key={grade}
                value={grade}
                className="bg-[var(--surface)] text-[var(--text)]">
                {grade}° Grado
            </option>
        ))}

    </select>
        </div>

        {/* Botones */}
            <div className="flex justify-end gap-3 pt-4">
                <SecondaryButton type="button" onClick={onCancel}>
                    Cancelar
                </SecondaryButton>

                <PrimaryButton>
                    {mode === "create"
                        ? "Guardar"
                        : "Actualizar"}
                </PrimaryButton>
            </div>
    </form>
    );
};

export default ParticipantForm;