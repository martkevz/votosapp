import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';

export function useRanking() {
    return useQuery({
        queryKey: ['ranking'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('participant_ranking')
                .select('*');
            if (error) throw new Error(error.message);
            return data; // ya incluye id, full_name, total_votes, total_amount
        },
    });
} 