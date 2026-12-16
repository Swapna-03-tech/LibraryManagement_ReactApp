import { Routes, Route } from 'react-router-dom';

import Login from '../Auth/Login';
import Register from '../Auth/Register';
import UserDashboard from '../Dashboard/UserDashboard';

function AppRouter() {

    return (

        <Routes>

            <Route path="/" element={<Login />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={<UserDashboard />} />

            

        </Routes>

    );
}

export default AppRouter;
