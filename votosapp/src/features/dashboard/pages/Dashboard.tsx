import { useEffect, useState } from "react";

import PageContainer from "../../../shared/components/PageContainer";

import DashboardHeader from "../components/DashboardHeader";
import StatsCard from "../components/StatsCard";
import CreateParticipantModal from "../components/CreateParticipantModal";
import EditParticipantModal from "../components/EditParticipantModal";
import ParticipantsSection from "../components/ParticipantsSection";
import VoteModal from "../components/VoteModal";
import DeleteParticipantModal from "../components/DeleteParticipantModal";
import { exportToExcel, exportToPDF } from '../../../shared/utils/exportUtils';

import type { Participant } from "../../../types/Participant";
import type { MovementType } from "../../../shared/constants/MovementType";
import { useParticipants } from "../../../shared/hooks/useParticipants";
import { Loader, Vote, HandCoins } from "lucide-react";
import { supabase } from "../../../lib/supabase";
import { useQueryClient } from "@tanstack/react-query";

const Dashboard = () => {

    const queryClient = useQueryClient();
    const { data: participants, isLoading, error } = useParticipants();

    // Estado del modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isVoteOpen, setIsVoteOpen] = useState(false);
    const [voteMode, setVoteMode] = useState<MovementType>("ADD");

    useEffect(() => {
        const channel = supabase
            .channel('participants-changes')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'participants' },
                () => {
                    queryClient.invalidateQueries({ queryKey: ['participants'] });
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [queryClient]);

    const handleEditParticipant = (participant: Participant) => {
        setSelectedParticipant(participant);
        setIsEditOpen(true);
    };

    if (isLoading) return <Loader />;
    if (error) return <div>Error: {error.message}</div>;

    const handleVote = (
        participant: Participant,
        mode: MovementType
    ) => {
        setSelectedParticipant(participant);
        setVoteMode(mode);
        setIsVoteOpen(true);
    };

    const handleDelete = (participant: Participant) => {
        setSelectedParticipant(participant);
        setIsDeleteOpen(true);
    }

    const totalVotes = participants?.reduce((sum, p) => sum + p.total_votes, 0) || 0;
    const totalAmount = participants?.reduce((sum, p) => sum + p.total_amount, 0) || 0;

    const handleExportPDF = () => {
        if (participants) exportToPDF(participants);
    };

    const handleExportExcel = () => {
        if (participants) exportToExcel(participants);
    };

    return (

        <PageContainer>

            <DashboardHeader
                onCreateParticipant={() => setIsModalOpen(true)}
            />

            <section className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">

                <StatsCard
                    icon={<Vote size={36} />}
                    title="Total de votos"
                    value={totalVotes.toString()}
                />

                <StatsCard
                    icon={<HandCoins size={36} />}
                    title="Total recaudado"
                    value={`$${totalAmount.toFixed(2)}`}
                />

            </section>

            <CreateParticipantModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            <EditParticipantModal
                isOpen={isEditOpen}
                onClose={() => setIsEditOpen(false)}
                participant={selectedParticipant}
            />

            <VoteModal
                isOpen={isVoteOpen}
                onClose={() => setIsVoteOpen(false)}
                participant={selectedParticipant}
                mode={voteMode}
            />

            <DeleteParticipantModal
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                participant={selectedParticipant}
            />

            <ParticipantsSection
                participants={participants ?? []}
                onEditParticipant={handleEditParticipant}
                onAddVote={(participant) => handleVote(participant, "ADD")}
                onRemoveVote={(participant) => handleVote(participant, "SUBTRACT")}
                onDelete={handleDelete}
                showExport={true}
                showAmount={true}
                showActions={true}
                onExportPDF={handleExportPDF}
                onExportExcel={handleExportExcel}
            />

        </PageContainer>

    );

};

export default Dashboard;