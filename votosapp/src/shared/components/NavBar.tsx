import NavButton from "./NavButton";
import { useAuth } from "../../features/auth/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const { user, isAdmin, signOut } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/');
    };

    const handleLogin = () => {
        navigate('/login');
    };

    return (
        <header className="mb-10 flex flex-col items-center">
            <h1 className="mb-8 text-center text-5xl font-extrabold tracking-tight text-[var(--gold)]">
                Reina y Rey de la Escuela 2026
            </h1>

            <nav className="flex w-full max-w-6xl rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur-xl">

                {/**Panel público con información resumida**/}
                <NavButton to="/" label="Panel General" />

                {/* Solo admin puede acceder a panel principal*/}
                {user && (
                    <NavButton to="/dashboard" label="Panel Principal" />
                )}

                <NavButton to="/converter" label="Herramientas" />


                {/* Botón de autenticación según estado */}
                {user && isAdmin ? (
                    <button
                        onClick={handleLogout}
                        className="flex-1 rounded-full px-6 py-3 text-center font-medium text-red-400 transition-all duration-300 hover:bg-red-500/10"
                    >
                        Cerrar sesión
                    </button>
                ) : (
                    <button
                        onClick={handleLogin}
                        className="flex-1 rounded-full px-6 py-3 text-center font-medium text-[var(--purple)] transition-all duration-300 hover:bg-white/5"
                    >
                        Iniciar sesión
                    </button>
                )}
            </nav>
        </header>
    );
};

export default Navbar;