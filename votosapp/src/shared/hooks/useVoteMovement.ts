import type { MovementType } from "../constants/MovementType";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';

interface AddVoteParams {
    participant_id: string;
    movement_type: MovementType;
    votes: number;
    reason?: string;
    user_id: string; // desde el perfil autenticado
}

export function useAddVote() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ participant_id, movement_type, votes, reason, user_id }: AddVoteParams) => {
            // Obtener precio actual
            const { data: priceData, error: priceError } = await supabase
                .from('settings')
                .select('value')
                .eq('key', 'vote_price')
                .single();
            if (priceError) throw new Error("Error obteniendo el precio: " + priceError.message);
            const price = parseFloat(priceData.value);
            const amount = votes * price;

            // Insertar movimiento
            const { data, error } = await supabase
                .from('vote_movements')
                .insert([{
                    participant_id,
                    user_id,
                    movement_type,
                    votes,
                    amount,
                    reason: reason || null,
                }])
                .select()
                .single();

            if (error) throw new Error("Error insertando movimiento: " + error.message);
            return data;
        },
        onSuccess: () => {
            // Invalidar queries afectadas
            queryClient.invalidateQueries({ queryKey: ['participants'] });
            queryClient.invalidateQueries({ queryKey: ['ranking'] });
        },
    });
}