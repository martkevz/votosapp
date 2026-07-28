import PrimaryButton from "../../../shared/components/buttons/PrimaryButton";
import SecondaryButton from "../../../shared/components/buttons/SecondaryButton";
import type { MovementType } from "../../../shared/constants/MovementType";

interface VoteActionsProps {
    mode: MovementType;
    disabled?: boolean;
    onCancel: () => void;
    onConfirm?: () => void;
}

const VoteActions = ({
    mode,
    disabled,
    onCancel,
    onConfirm,
}: VoteActionsProps) => {

    return (

        <div className="mt-8 flex justify-end gap-4">

            <SecondaryButton onClick={onCancel}>Cancelar</SecondaryButton>

            <PrimaryButton
                disabled={disabled}
                onClick={onConfirm}
                className={
                    disabled
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                }
            >

                {
                    mode === "ADD"
                        ? "Confirmar"
                        : "Descontar"
                }
            </PrimaryButton>

        </div>
    );
};

export default VoteActions;