import { useEffect, useState } from "react";

import Modal from "../../../shared/components/modal/Modal";

import QuantitySelector from "../../../shared/components/forms/QuantitySelector";

import VoteSummary from "./VoteSummary";

import type { Participant } from "../../../types/Participant";

import { DEFAULT_VOTE_PRICE } from "../../../shared/constants/voting";

import type { VoteInputMode } from "../../../types/VoteInputMode";

import VoteInputModeSelector from "../../../shared/components/forms/VoteInputModeSelector";

import VoteConversionCard from "./VoteConversionCard";

import VoteActions from "./VoteActions";
import type { MovementType } from "../../../shared/constants/MovementType";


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

    useEffect(() => {
        if (isOpen) {
            setQuantity(1);
            setInputMode("votes");
        }
    }, [isOpen]);

    const votes = inputMode === "votes" ? quantity : Math.round(quantity / DEFAULT_VOTE_PRICE);

    const total = inputMode === "money" ? quantity : votes * DEFAULT_VOTE_PRICE;

    const exceedsVotes = Boolean(mode === "SUBTRACT" && participant && votes > participant.total_votes);

    return (
            <Modal
                title={
                    mode === "ADD"
                        ? "Registrar votos"
                        : "Restar votos"
                }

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

            {
                exceedsVotes && (
                    <p className="mt-3 text-center text-sm text-red-400">
                        Este participante solo tiene {" "} {participant?.total_votes} votos.
                    </p>
                )
            }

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
                onConfirm={() => {
                    // Más adelante aquí guardaremos en Supabase
                }}
            />
        </Modal>
    );
}

export default VoteModal;
