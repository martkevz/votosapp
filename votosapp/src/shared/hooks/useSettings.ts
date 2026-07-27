import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';

// Para obtener el precio del voto
export function useVotePrice() {
    return useQuery({
        queryKey: ['votePrice'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('settings')
                .select('value')
                .eq('key', 'vote_price')
                .single();
            if (error) throw new Error(error.message);
            return parseFloat(data.value);
        },
        staleTime: Infinity, // porque nunca cambia
    });
}