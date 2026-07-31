import PageContainer from "../../../shared/components/PageContainer";

import MoneyToVotesCard from "../components/MoneyToVotesCard";
import VotesToMoneyCard from "../components/VotesToMoneyCard";

const Converter= () => {

    return (

        <PageContainer>

            <div className="mb-10">

                <h2 className="text-3xl font-bold text-[var(--gold)]">
                    Herramientas de conversión
                </h2>

                <p className="mt-2 text-white/70">
                    Convierte dinero en votos o votos en dinero.
                </p>

            </div>

            <div
                className="
                grid
                grid-cols-1
                gap-8
                lg:grid-cols-2
            ">

                <MoneyToVotesCard />

                <VotesToMoneyCard />

            </div>

        </PageContainer>

    );

};

export default Converter;