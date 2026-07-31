import { Outlet, Link } from "react-router-dom";
import BackgroundGlow from "../shared/components/BackgroundGlow";
import Navbar from "../shared/components/NavBar";

const PublicLayout = () => {


    return (
        <>
            <BackgroundGlow />
            <main className="relative min-h-screen px-6 py-10">
                <Navbar />
                <Outlet />
            </main >
        </>
    );
};

export default PublicLayout;