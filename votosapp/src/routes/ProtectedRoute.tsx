import { Navigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import { Loader } from 'lucide-react';
import type { JSX } from 'react/jsx-runtime';

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    const { user, isAdmin, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader className="h-8 w-8 animate-spin text-[var(--purple)]" />
            </div>
        );
    }

    if (!user || !isAdmin) {
        // Redirige al login si no está autenticado o no es admin
        return <Navigate to="/login" replace />;
    }

    return children;
};