import type { ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
    title: string;
    subtitle?: string;
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
}

const Modal = ({
    title,
    subtitle,
    isOpen,
    onClose,
    children,
}: ModalProps) => {

    if (!isOpen) return null;

return (
        <div
            className="fixed inset-0 z-50 flex items-center
                justify-center bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            >

            <div
                className="w-full max-w-lg animate-[modalAppear_.25s_ease] rounded-3xl border
                border-[var(--purple)] bg-[var(--surface)] p-8 shadow-[0_0_50px_rgba(157,78,221,.25)]"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="mb-6 flex items-center justify-between">

                    <div>
                        <h2 className="text-2xl font-bold text-[var(--gold)]">
                            {title}
                        </h2>

                        {subtitle && (
                            <p className="mt-1 text-sm text-white/60">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-full p-2 transition hover:bg-white/10">
                        <X size={22} />
                    </button>

                </div>

                {children}
                
            </div>
        </div>
    );
};

export default Modal;