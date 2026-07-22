import { NavLink } from "react-router-dom";

interface NavButtonProps {
    to: string;
    label: string;
    }

    const NavButton = ({ to, label }: NavButtonProps) => {
    return (
        <NavLink
        to={to}
        className={({ isActive }) =>
            `flex-1 rounded-full px-6 py-3 text-center font-medium transition-all duration-300
            ${
            isActive
                ? "bg-[var(--purple)] text-white shadow-[0_0_25px_rgba(157,78,221,0.7)]"
                : "text-[var(--text)] hover:bg-white/5"
            }
            `
        }
        >
        {label}
        </NavLink>
    );
};

export default NavButton;