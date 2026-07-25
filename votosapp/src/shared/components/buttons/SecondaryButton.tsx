import type { ButtonHTMLAttributes, ReactNode } from "react";

interface SecondaryButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
}

const SecondaryButton = ({
    children,
    className = "",
    ...props
}: SecondaryButtonProps) => {
    return (
    <button
        {...props}
        className={`rounded-full border border-white/10 bg-white/5px-6
            py-3 px-5 text-white transition-all duration-300 hover:bg-white/10
            ${className}
        `}
        >
        {children}
        </button>
    );
};

export default SecondaryButton;