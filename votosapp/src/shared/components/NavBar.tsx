import NavButton from "./NavButton";

const Navbar = () => {
    return (
        <header className="mb-10 flex flex-col items-center">

        <h1
            className="mb-8 text-center text-5xl font-extrabold tracking-tight text-[var(--gold)]">
            Reina y Rey de la Escuela 2026
        </h1>

        <nav
            className="flex w-full max-w-6xl rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur-xl">
            <NavButton
            to="/dashboard"
            label="Panel Principal"
            />

            <NavButton
            to="/converter"
            label="Herramientas"
            />
        </nav>

        </header>
    );
};

export default Navbar;