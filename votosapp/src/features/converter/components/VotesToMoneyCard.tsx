import { useState } from "react";

import { Vote } from "lucide-react";

import { votesToMoney } from "../../../shared/utils/voteCalculator";
import VoteConversionCard from "../../dashboard/components/VoteConversionCard";

const VotesToMoneyCard = () => {

    const [votesInput, setVotesInput] = useState("1");

    const votes = Number(votesInput);

    const money = votesToMoney(votes);

    return (

        <section
            className="rounded-3xl border border-white/10 bg-[var(--surface)] p-8">

            <div className="mb-6 flex items-center gap-3">

                <Vote className="text-[var(--purple)]"/>

                <h3 className="text-xl font-semibold text-[var(--gold)]">Votos → Dinero</h3>

            </div>

            <p className="mb-3 text-white/70">Ingrese una cantidad de votos.</p>

            <input
                type="number"
                min="0"
                step="1"
                value={votesInput}
                onChange={(e) => setVotesInput(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[var(--background)] px-4 py-3
                    text-xl text-[var(--gold)] outline-none transition focus:border-[var(--purple)]"/>

            <div className="mt-8">

                <VoteConversionCard
                    inputMode="votes"
                    votes={votes}
                    total={money}
                />

            </div>

        </section>
    );
};

export default VotesToMoneyCard;