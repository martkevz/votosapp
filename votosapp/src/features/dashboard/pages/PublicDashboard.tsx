// features/dashboard/pages/PublicDashboard.tsx
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../../lib/supabase";
import { useParticipants } from "../../../shared/hooks/useParticipants";
import { Loader, Trophy } from "lucide-react";
import PageContainer from "../../../shared/components/PageContainer";
import ParticipantsSection from "../components/ParticipantsSection";

const PublicDashboard = () => {
    const queryClient = useQueryClient();
    const { data: participants, isLoading, error } = useParticipants();

    // Realtime para actualizar la lista en tiempo real
    useEffect(() => {
        const channel = supabase
            .channel("public-participants-changes")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "participants" },
                () => {
                    queryClient.invalidateQueries({ queryKey: ["participants"] });
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [queryClient]);

    if (isLoading) return <Loader className="mx-auto mt-20" />;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <PageContainer>

            <div className="mb-6 text-center">
                <h1 className="flex items-center justify-center gap-3 text-3xl font-bold text-[var(--gold)]">
                    <Trophy size={36} />
                    <span>Votación Reina de la Escuela 2026</span>
                </h1>
                <p className="mt-2 text-white/60">
                    Apoya a tu candidata/o favorita/o comprando votos.
                </p>
            </div>

            <ParticipantsSection
                participants={participants || []}
                showAmount={false} // No mostrar recaudado
                showActions={false} // No mostrar botones de acción
                showExport={false} // No mostrar exportación
            />
        </PageContainer>
    );
};

export default PublicDashboard;