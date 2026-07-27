import type { MovementType } from "../shared/constants/MovementType";

export interface VoteMovement {
    id: string;
    participant_id: string;
    user_id: string;
    movement_type: MovementType;
    votes: number;
    amount: number;
    reason: string | null;
    created_at: string;
}