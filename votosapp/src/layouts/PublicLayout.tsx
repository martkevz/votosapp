import { Outlet, Link } from "react-router-dom";
import BackgroundGlow from "../shared/components/BackgroundGlow";
import { useAuth } from "../features/auth/AuthContext";

const PublicLayout = () => {


    return (
        <>
            <BackgroundGlow />
            <main className="relative min-h-screen px-6 py-10">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-[var(--gold)]">
                        Reina de la Escuela 2026
                    </h1>
                    <div className="flex gap-4">
                        <Link
                            to="/"
                            className="text-white/70 transition hover:text-white"
                        >
                            Ranking
                        </Link>
                        <Link
                            to="/converter"
                            className="text-white/70 transition hover:text-white"
                        >
                            Conversor
                        </Link>
                        <Link
                            to="/login"
                            className="rounded-lg bg-[var(--purple)] px-4 py-2 text-sm font-medium text-white shadow-[0_0_20px_rgba(157,78,221,0.3)] transition hover:shadow-[0_0_30px_rgba(157,78,221,0.5)]"
                        >
                            Iniciar sesión (Admin)
                        </Link>
                    </div>
                </div>
                <Outlet />
            </main>
        </>
    );
};

export default PublicLayout;