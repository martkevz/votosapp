import type { Grade } from "../shared/constants/Grade";

export interface Participant {
    id: string;
    full_name: string;
    grade_id: Grade;
    active: boolean;
    total_votes: number;
    total_amount: number;
    created_at: string;
}