import Modal from "../../../shared/components/modal/Modal";
import ParticipantForm from "./ParticipantForm";

interface CreateParticipantModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CreateParticipantModal = ({
    isOpen,
    onClose,
}: CreateParticipantModalProps) => {
    return (
        <Modal
            title="Crear participante"
            isOpen={isOpen}
            onClose={onClose}
            >
            <ParticipantForm 
                mode="create"
                onCancel={onClose}
            />
        </Modal>
    );
};

export default CreateParticipantModal;