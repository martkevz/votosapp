export const participantsFilters = [
    {
        value: "votes",
        label: "Más votos",
    },
    {
        value: "grade",
        label: "Grado",
    },
    {
        value: "name",
        label: "Nombre",
    },
] as const;

export type ParticipantsFilter =
    typeof participantsFilters[number]["value"];