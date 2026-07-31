import { useEffect, useState } from "react";
import Modal from "../../../shared/components/modal/Modal";
import QuantitySelector from "../../../shared/components/forms/QuantitySelector";
import VoteSummary from "./VoteSummary";
import type { Participant } from "../../../types/Participant";
import type { VoteInputMode } from "../../../types/VoteInputMode";
import VoteInputModeSelector from "../../../shared/components/forms/VoteInputModeSelector";
import VoteConversionCard from "./VoteConversionCard";
import VoteActions from "./VoteActions";
import type { MovementType } from "../../../shared/constants/MovementType";
import { useVotePrice } from "../../../shared/hooks/useSettings";
import { useAddVote } from "../../../shared/hooks/useVoteMovement";
import { useAuth } from "../../auth/AuthContext";
import { Loader } from "lucide-react";


interface VoteModalProps {
    isOpen: boolean;
    onClose: () => void;
    participant: Participant | null;
    mode: MovementType;
}

const VoteModal = ({
    isOpen,
    onClose,
    participant,
    mode,
}: VoteModalProps) => {

    const [quantity, setQuantity] = useState(1);

    const [inputMode, setInputMode] = useState<VoteInputMode>("votes");

    const { data: votePrice, isLoading: priceLoading } = useVotePrice();
    const addVote = useAddVote();
    const { user, profile } = useAuth();

    useEffect(() => {
        if (isOpen) {
            setQuantity(1);
            setInputMode("votes");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const price = votePrice ?? 0.05;
    const votes = inputMode === "votes" ? quantity : Math.round(quantity / price);
    const total = inputMode === "money" ? quantity : votes * price;

    const exceedsVotes = Boolean(
        participant &&
        mode === "SUBTRACT" &&
        votes > participant.total_votes
    );

    const handleConfirm = async () => {
        if (!participant || !user) return;
        try {
            await addVote.mutateAsync({
                participant_id: participant.id,
                movement_type: mode,
                votes,
                user_id: user.id,
            });
            onClose();
        } catch (error) {
            alert("Error al registrar votos: " + (error as Error).message);
        }
    };

    if (priceLoading) return <Loader className="mx-auto" />;

    return (
        <Modal
            title={mode === "ADD" ? "Registrar votos" : "Restar votos"}
            subtitle={participant?.full_name}
            isOpen={isOpen}
            onClose={onClose}
        >

            <div className="space-y-6">

                <VoteInputModeSelector
                    value={inputMode}
                    onChange={setInputMode}
                />

                <p className="mb-3 text-sm text-white/70">
                    {
                        inputMode === "votes"
                            ? "Cantidad de votos"
                            : "Cantidad en dinero"
                    }
                </p>

                <QuantitySelector
                    value={quantity}
                    onChange={setQuantity}
                    mode={mode}
                    inputMode={inputMode}
                    hasError={exceedsVotes}
                />

                <VoteConversionCard
                    inputMode={inputMode}
                    votes={votes}
                    total={total}
                />

                {exceedsVotes && (
                    <p className="mt-3 text-center text-sm text-red-400">
                        Este participante solo tiene {participant?.total_votes} votos.
                    </p>
                )}

            </div>

            <div className="mt-8">
                <VoteSummary
                    votes={votes}
                    total={total}
                    mode={mode}
                />
            </div>

            <VoteActions
                mode={mode}
                disabled={exceedsVotes || quantity <= 0}
                onCancel={onClose}
                onConfirm={handleConfirm}
            />
        </Modal>
    );
}

export default VoteModal;
