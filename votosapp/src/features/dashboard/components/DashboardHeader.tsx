import PrimaryButton from "../../../shared/components/buttons/PrimaryButton";

interface DashboardHeaderProps {
    onCreateParticipant: () => void;
}

const DashboardHeader = ({ onCreateParticipant }: DashboardHeaderProps) => {
    return (

        <section className="mb-8 flex items-center justify-between">

            <div>

                <h2 className="text-3xl font-bold text-[var(--gold)]">
                    Panel Principal
                </h2>

                <p className="mt-1 text-sm text-white/70">
                    Administra participantes y registra votos.
                </p>

            </div>

            <PrimaryButton
                onClick={onCreateParticipant}
            >
                + Crear Participante
            </PrimaryButton>

        </section>

    );
};

export default DashboardHeader;