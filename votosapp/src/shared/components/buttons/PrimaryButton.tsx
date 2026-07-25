import type { ButtonHTMLAttributes, ReactNode } from "react";

interface PrimaryButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
}

const PrimaryButton = ({
    children,
    className = "",
    ...props
}: PrimaryButtonProps) => {
    return (
        <button 
            {...props}
            className={`rounded-full bg-[var(--teal)] px-10 py-4 font-semibold text-[var(--background)] transition-all duration-300 hover:scale-105 
            hover:shadow-[0_0_25px_rgba(0,201,167,.45)] disabled:opacity-50 disabled:cursor-not-allowed 
            ${className}
            `}
            >
            {children}
        </button>
    );
};

export default PrimaryButton;