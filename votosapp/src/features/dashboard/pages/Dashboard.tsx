import { useState } from "react";

import PageContainer from "../../../shared/components/PageContainer";

import DashboardHeader from "../components/DashboardHeader";
import StatsCard from "../components/StatsCard";
import CreateParticipantModal from "../components/CreateParticipantModal";
import EditParticipantModal from "../components/EditParticipantModal";
import ParticipantsSection from "../components/ParticipantsSection";
import VoteModal from "../components/VoteModal";

import { participants } from "../../../data/participants";
import type { Participant } from "../../../types/Participant";
import type { MovementType } from "../../../shared/constants/MovementType";

const Dashboard = () => {

    // Estado del modal
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const [isVoteOpen, setIsVoteOpen] = useState(false);

    const [voteMode, setVoteMode] = useState<MovementType>("ADD");

    const handleEditParticipant  = (participant: Participant) => {
        setSelectedParticipant(participant);
        setIsEditOpen(true);
    };

    const handleVote = (
        participant: Participant,
        mode: MovementType
    ) => {
        setSelectedParticipant(participant);
        setVoteMode(mode);
        setIsVoteOpen(true);
    };

    return (

        <PageContainer>

            <DashboardHeader
                onCreateParticipant={() => setIsModalOpen(true)}
            />

            <section className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">

                <StatsCard
                    icon="🗳️"
                    title="Total de votos"
                    value="245"
                />

                <StatsCard
                    icon="💰"
                    title="Total recaudado"
                    value="$122.50"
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
            
            <ParticipantsSection
                participants={participants}

                onEditParticipant={handleEditParticipant}

                onAddVote={(participant) => handleVote(participant, "ADD")}

                onRemoveVote={(participant) => handleVote(participant, "SUBTRACT")}
            />

        </PageContainer>

    );

};

export default Dashboard;