import PrimaryButton from "../../../shared/components/buttons/PrimaryButton";
import SecondaryButton from "../../../shared/components/buttons/SecondaryButton";

const grades = [
    "1° Grado",
    "2° Grado",
    "3° Grado",
    "4° Grado",
    "5° Grado",
    "6° Grado",
    "7° Grado",
    "8° Grado",
    "9° Grado",
];

interface Participant {
    name: string;
    grade: string;
}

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
            defaultValue={participant?.name}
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

        {grades.map((grade) => (

            <option
                key={grade}
                value={grade}
                className="bg-[var(--surface)] text-[var(--text)]">
                {grade}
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