import { createBrowserRouter, Navigate } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import PublicLayout from '../layouts/PublicLayout';
import Dashboard from '../features/dashboard/pages/Dashboard';
import Converter from '../features/converter/pages/Converter';
import LoginPage from '../features/auth/pages/LoginPage';
import { ProtectedRoute } from './ProtectedRoute';
import PublicDashboard from '../features/dashboard/pages/PublicDashboard';

export const router = createBrowserRouter([
    // Ruta pública (estudiantes/visitantes)
    {
        path: '/',
        element: <PublicLayout />,
        children: [
            { index: true, element: <PublicDashboard /> }, // Ranking público
            { path: 'converter', element: <Converter /> }, // Conversor accesible para todos
        ],
    },
    // Ruta de login
    {
        path: '/login',
        element: <LoginPage />,
    },
    // Rutas protegidas (solo admin)
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <AdminLayout />
            </ProtectedRoute>
        ),
        children: [
            { path: 'dashboard', element: <Dashboard /> },
        ],
    },
    // Redirección por defecto
    {
        path: '*',
        element: <Navigate to="/" replace />,
    },
]);