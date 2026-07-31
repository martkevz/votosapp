import { Outlet, useNavigate } from "react-router-dom";
import BackgroundGlow from "../shared/components/BackgroundGlow";
import Navbar from "../shared/components/NavBar";
import { useAuth } from "../features/auth/AuthContext";

const AdminLayout = () => {
    const { signOut } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <>
            <BackgroundGlow />
            <main className="relative min-h-screen px-6 py-10">
                <Navbar />
                <div className="mb-4 flex justify-end">
                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-red-500/20 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/30"
                    >
                        Cerrar sesión
                    </button>
                </div>
                <Outlet />
            </main>
        </>
    );
};

export default AdminLayout;