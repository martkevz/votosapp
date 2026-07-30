import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";
import { type Participant } from "../../types/Participant";

// Para obtener participantes
export function useParticipants() {
    return useQuery({
        queryKey: ['participants'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("participants")
                .select("*")
                .order("full_name");
            if (error) throw new Error("Error: " + error.message);
            return data as Participant[];
        },
    });
}

// Para agregar un nuevo participante
export function useAddParticipant() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newParticipant: Omit<Participant, "id" | "total_votes" | "total_amount" | "created_at" | "active">) => {
            const { data, error } = await supabase.from("participants")
                .insert([{ ...newParticipant, total_votes: 0, total_amount: 0, active: true }])
                .select()
                .single();

            if (error) throw new Error("Error insertando participante: " + error.message);
            return data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["participants"] });
        },
    });
}

// Para editar un participante ya existente
export function useUpdateParticipant() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, ...updates }: Partial<Participant> & { id: string }) => {
            const { data, error } = await supabase
                .from('participants')
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            if (error) throw new Error(error.message);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['participants'] });
        },
    });
}