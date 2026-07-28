import Modal from "../../../shared/components/modal/Modal";
import ParticipantForm from "./ParticipantForm";

import type { Participant } from "../../../types/Participant";

interface EditParticipantModalProps {
    isOpen: boolean;
    onClose: () => void;
    participant: Participant | null;
}

const EditParticipantModal = ({
    isOpen,
    onClose,
    participant,
}: EditParticipantModalProps) => {

    return (

        <Modal
            title="Editar participante"
            subtitle={participant?.full_name}
            isOpen={isOpen}
            onClose={onClose}
        >

            <ParticipantForm
                mode="edit"
                onCancel={onClose}
                participant={participant ?? undefined}
            />

        </Modal>

    );

};

export default EditParticipantModal;