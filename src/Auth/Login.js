import React, { useState } from 'react';
import './Login.css';
import api from '../api/axiosConfig';
import { Link, useNavigate } from 'react-router-dom';
import { loginAPI } from '../service/authService';

import { useDispatch } from 'react-redux';
import { login } from '../redux/slices/authSlice';


function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState("");
    const navigate = useNavigate();

    const dispatch = useDispatch();

    // Form validation
    const validateForm = () => {

        let newErrors = {};

        if (!username.trim()) {
            newErrors.username = "Username is required";
        }

        if (!password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const getRoleFromToken = (token) => {

        const payload = token.split('.')[1];

        const decodedPayload = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));

        return decodedPayload.permissions;
    };

    // Handle login
    const handleLogin = async (e) => {
        e.preventDefault();
        setApiError("");

        if (!validateForm()) {
            return;
        }

        try {

            const response = await loginAPI({
                username: username.trim(),
                password: password
            });

            const token = response.data.token;
            const role = getRoleFromToken(token);

            dispatch(login({
                ...response.data,
                token: token,
                role: role
            }));

            navigate("/dashboard");
        }



        catch (error) {

            if (error.response) {
                setApiError(
                    error.response.data.message || "Invalid username or password"
                );
            } else {
                setApiError("Unable to connect to the server");
            }
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                {/* Header */}
                <div className="login-header">
                    <h1>Library Management System</h1>
                    <p>Read   Learn   Grow</p>
                </div>

                {/* Welcome Section */}
                <div className="welcome-section">
                    <h2>Welcome Back!</h2>
                    <p>Login to access your library account</p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin}>

                    {/* Username */}
                    <div className="input-group">

                        <label>Username</label>

                        <input
                            type="text"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value);
                                setErrors({ ...errors, username: "" });
                            }}
                        />

                        {errors.username && (
                            <p className="error-message">
                                {errors.username}
                            </p>
                        )}

                    </div>

                    {/* Password */}
                    <div className="input-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setErrors({ ...errors, password: "" });
                            }}
                        />

                        {errors.password && (
                            <p className="error-message">
                                {errors.password}
                            </p>
                        )}

                    </div>
                    <div className="forgot-password-link">
                        <Link to="/forgot-password">Forgot Password?</Link>
                    </div>

                    {/* API Error */}
                    {apiError && (
                        <p className="error-message api-error">
                            {apiError}
                        </p>
                    )}

                    {/* Login Button */}
                    <button type="submit" className="login-button">
                        Login
                    </button>

                </form>

                {/* Register Section */}
                <div className="register-section">
                    New user? <Link to="/register">Register here</Link>
                </div>

            </div>

        </div>
    );
}

export default Login;
