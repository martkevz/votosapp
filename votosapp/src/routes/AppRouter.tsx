import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";

import Dashboard from "../features/dashboard/pages/Dashboard";
import Converter from "../features/converter/pages/Converter";

const AppRouter = () => {
    return (
        <BrowserRouter>

        <Routes>

            <Route element={<AdminLayout />}>

            <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
            />

            <Route
                path="/dashboard"
                element={<Dashboard />}
            />

            <Route
                path="/converter"
                element={<Converter />}
            />

            </Route>

        </Routes>

        </BrowserRouter>
    );
};

export default AppRouter;