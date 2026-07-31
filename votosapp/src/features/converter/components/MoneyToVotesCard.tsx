import { useState } from "react";

import { BadgeDollarSign } from "lucide-react";

import VoteConversionCard from "../../dashboard/components/VoteConversionCard";
import { moneyToVotes } from "../../../shared/utils/voteCalculator";


const MoneyToVotesCard = () => {

    const [moneyInput, setMoneyInput] = useState("1");

    const money = Number(moneyInput);

    const votes = moneyToVotes(money);

    return (

        <section
            className="rounded-3xl border border-white/10 bg-[var(--surface)] p-8">

            <div className="mb-6 flex items-center gap-3">

                <BadgeDollarSign className="text-[var(--teal)]"/>

                <h3 className="text-xl font-semibold text-[var(--gold)]">Dinero → Votos</h3>

            </div>

            <p className="mb-3 text-white/70">Ingrese una cantidad de dinero.</p>

            <input
                type="number"
                min="0"
                step="0.01"
                value={moneyInput}
                onChange={(e)=>setMoneyInput(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[var(--background)] px-4
                    py-3 text-xl text-[var(--gold)] outline-none transition focus:border-[var(--purple)]"/>

            <div className="mt-8">
                <VoteConversionCard
                    inputMode="money"
                    votes={votes}
                    total={money}
                />
            </div>

        </section>
    );
};

export default MoneyToVotesCard;