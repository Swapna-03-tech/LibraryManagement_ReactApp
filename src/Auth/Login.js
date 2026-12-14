
import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState("");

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

    // Handle login
    const handleLogin = async (e) => {

        e.preventDefault();

        setApiError("");

        if (!validateForm()) {
            return;
        }

        try {

            const response = await axios.post(
                'http://localhost:8080/auth/login',
                {
                    username: username,
                    password: password
                }
            );

            console.log("Login successful");
            console.log(response.data);

        } catch (error) {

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
                    <div className="book-icon">📚</div>

                    <h1>Library Management System</h1>
                    <p>Read • Learn • Grow</p>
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
                                setErrors({...errors, username: ""});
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
                                setErrors({...errors, password: ""});
                            }}
                        />

                        {errors.password && (
                            <p className="error-message">
                                {errors.password}
                            </p>
                        )}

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
                    New user? <a href="#register">Register here</a>
                </div>

            </div>

        </div>
    );
}

export default Login;
