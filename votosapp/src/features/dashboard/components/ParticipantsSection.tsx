import { ArrowDownUp, FileSpreadsheet, FileText } from "lucide-react";
import SecondaryButton from "../../../shared/components/buttons/SecondaryButton";
import ParticipantCard from "./ParticipantCard";
import type { Participant } from "../../../types/Participant";
import { useMemo, useState } from "react";
import { participantsFilters, type ParticipantsFilter } from "../../../shared/constants/filters";

interface ParticipantsSectionProps {
    participants: Participant[];
    onEditParticipant?: (participant: Participant) => void;
    onAddVote?: (participant: Participant) => void;
    onRemoveVote?: (participant: Participant) => void;
    onDelete?: (participant: Participant) => void;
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
    onDelete,
    showExport = false,
    showAmount = false,
    showActions = false,
    onExportPDF,
    onExportExcel,
}: ParticipantsSectionProps) => {
    const [sortBy, setSortBy] = useState<ParticipantsFilter>("votes");

    const sortedParticipants = useMemo(() => {
        return [...participants]
            .filter(participant => participant.active)
            .sort((a, b) => {
                switch (sortBy) {
                    case "votes":
                        return b.total_votes - a.total_votes;

                    case "grade":
                        return Number(a.grade_id) - Number(b.grade_id);

                    case "name":
                        return a.full_name.localeCompare(b.full_name);

                    default:
                        return 0;
                }
            });
    }, [participants, sortBy]);

    return (

        <section className="mt-10">

            {/* Encabezado */}
            <div className="mb-6 flex items-center justify-between">

                <h2 className="text-2xl font-bold text-[var(--gold)]">
                    Participantes
                </h2>

                {showExport && (
                    <div className="flex gap-3">

                        <div className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 transition hover:bg-white/10" >
                            <ArrowDownUp
                                size={16}
                                className="text-white/60"
                            />

                            <select
                                value={sortBy}
                                onChange={(e) =>
                                    setSortBy(e.target.value as ParticipantsFilter)
                                }
                                className=" appearance-none bg-transparent text-sm text-white outline-none cursor-pointer pr-2 "
                            >
                                {participantsFilters.map((filter) => (
                                    <option
                                        key={filter.value}
                                        value={filter.value}
                                        className="bg-[var(--surface)] text-white"
                                    >
                                        {filter.label}
                                    </option>
                                ))}
                            </select>
                        </div>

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

            <div className="space-y-5">
                {sortedParticipants.map((participant) => (
                    <ParticipantCard
                        key={participant.id}
                        {...participant}
                        onEdit={onEditParticipant ? () => onEditParticipant(participant) : undefined}
                        onAddVote={onAddVote ? () => onAddVote(participant) : undefined}
                        onRemoveVote={onRemoveVote ? () => onRemoveVote(participant) : undefined}
                        onDelete={onDelete ? () => onDelete(participant) : undefined}
                        showAmount={showAmount}
                        showActions={showActions}
                    />
                ))}
            </div>


        </section>

    );

};

export default ParticipantsSection;