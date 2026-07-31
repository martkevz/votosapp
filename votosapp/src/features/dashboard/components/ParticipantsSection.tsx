import { FileSpreadsheet, FileText } from "lucide-react";
import SecondaryButton from "../../../shared/components/buttons/SecondaryButton";
import ParticipantCard from "./ParticipantCard";
import type { Participant } from "../../../types/Participant";

interface ParticipantsSectionProps {
    participants: Participant[];
    onEditParticipant?: (participant: Participant) => void;
    onAddVote?: (participant: Participant) => void;
    onRemoveVote?: (participant: Participant) => void;
    showExport?: boolean;
    showAmount?: boolean;
    showActions?: boolean;
    onExportPDF?: () => void;
    onExportExcel?: () => void;
}

const ParticipantsSection = ({
    participants,
    onEditParticipant,
    onAddVote,
    onRemoveVote,
    showExport = false,
    showAmount = false,
    showActions = false,
    onExportPDF,
    onExportExcel,
}: ParticipantsSectionProps) => {

    return (

        <section className="mt-10">

            {/* Encabezado */}
            <div className="mb-6 flex items-center justify-between">

                <h2 className="text-2xl font-bold text-[var(--gold)]">
                    Participantes
                </h2>

                {showExport && (
                    <div className="flex gap-3">

                        <SecondaryButton
                            className="flex items-center"
                            onClick={onExportPDF}
                        >
                            <FileText size={18} />
                            <span className="ml-2">PDF</span>
                        </SecondaryButton>

                        <SecondaryButton
                            className="flex items-center"
                            onClick={onExportExcel}
                        >
                            <FileSpreadsheet size={18} />
                            <span className="ml-2">Excel</span>
                        </SecondaryButton>

                    </div>
                )}

            </div>

            {/* Lista */}
            <div className="space-y-5">
                {participants.map((participant) => (
                    <ParticipantCard
                        key={participant.id}
                        {...participant}
                        onEdit={onEditParticipant ? () => onEditParticipant(participant) : undefined}
                        onAddVote={onAddVote ? () => onAddVote(participant) : undefined}
                        onRemoveVote={onRemoveVote ? () => onRemoveVote(participant) : undefined}
                        showAmount={showAmount}
                        showActions={showActions}
                    />
                ))}
            </div>

        </section>

    );

};

export default ParticipantsSection;