import type { ReactNode } from "react";

interface StatsCardProps {
    title: string;
    value: string;
    icon: ReactNode;
}

const StatsCard = ({ title, value, icon }: StatsCardProps) => {
    return (

        <article className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-[var(--purple)] hover:shadow-[0_0_20px_rgba(157,78,221,.35)]">
            <span className="text-3xl">
                {icon}
            </span>

            <h3 className="mt-4 text-sm uppercase tracking-widest text-white/70">
                {title}
            </h3>

            <p className="mt-2 text-4xl font-bold text-[var(--gold)]">
                {value}
            </p>
        </article>
    );
};

export default StatsCard;