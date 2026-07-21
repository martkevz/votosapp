import { Outlet } from "react-router-dom";
import BackgroundGlow from "../shared/components/BackgroundGlow";

const AdminLayout = () => {
    return (
        <>
        <BackgroundGlow />

        <main className="relative min-h-screen px-6 py-10">

            <Outlet />

        </main>
        </>
    );
};

export default AdminLayout;