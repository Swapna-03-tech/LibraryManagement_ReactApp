import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { forgotPasswordAPI } from '../service/authService';
import './ForgotPassword.css';

function ForgotPassword() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [apiMessage, setApiMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const validateForm = () => {

        if (!email.trim()) {
            setError("Email is required");
            return false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            setError("Enter a valid email address");
            return false;
        }

        setError("");
        return true;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setApiMessage("");

        if (!validateForm()) {
            return;
        }

        try {

            setLoading(true);

            const response = await forgotPasswordAPI({
                email: email.trim()
            });

            setApiMessage(response.message || "OTP sent successfully.");

            navigate('/reset-password', {
                state: { email: email.trim() }
            });

        } catch (err) {

            const message =
                err.response?.data?.message ||
                "Unable to process your request. Please try again.";

            setApiMessage(message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="forgot-container">

            <div className="forgot-card">

                <h2>Forgot Password?</h2>

                <p>
                    Enter your registered email address.
                    We'll send you an OTP to reset your password.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="forgot-form-group">
                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError("");
                                setApiMessage("");
                            }}
                            placeholder="Enter your email"
                        />

                        {error && (
                            <p className="error-message">{error}</p>
                        )}
                    </div>

                    {apiMessage && (
                        <p className="api-message">{apiMessage}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Sending OTP..." : "Send OTP"}
                    </button>

                </form>

                <p className="back-to-login">
                    Remember your password? <Link to="/login">Login</Link>
                </p>

            </div>

        </div>
    );
}

export default ForgotPassword;
