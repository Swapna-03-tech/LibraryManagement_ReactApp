import { Routes, Route } from 'react-router-dom';

import Login from '../Auth/Login';
import Register from '../Auth/Register';
import UserDashboard from '../Dashboard/UserDashboard';
import ForgotPassword from '../Auth/ForgotPassword';
import ResetPassword from '../Auth/ResetPassword';

function AppRouter() {

    return (

        <Routes>

            <Route path="/" element={<Login />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={<UserDashboard />} />

            <Route path="/forgot-password" element={<ForgotPassword />} />

            <Route path="/reset-password" element={<ResetPassword />} />

        </Routes>

    );
}

export default AppRouter;
