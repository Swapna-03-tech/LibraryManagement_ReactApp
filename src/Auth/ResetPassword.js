import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { resetPasswordAPI } from '../service/authService';
import './ResetPassword.css';

function ResetPassword() {

    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email || "";

    const [resetData, setResetData] = useState({
        otp: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const [apiMessage, setApiMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setResetData({
            ...resetData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });

        setApiMessage("");
    };

    const validateForm = () => {

        const newErrors = {};

        if (!email) {
            newErrors.email = "Email is missing. Please request an OTP again.";
        }

        if (!resetData.otp.trim()) {
            newErrors.otp = "OTP is required";
        }

        if (!resetData.newPassword) {
            newErrors.newPassword = "New password is required";
        } else if (resetData.newPassword.length < 6) {
            newErrors.newPassword = "Password must contain at least 6 characters";
        }

        if (!resetData.confirmPassword) {
            newErrors.confirmPassword = "Confirm password is required";
        } else if (resetData.newPassword !== resetData.confirmPassword) {
            newErrors.confirmPassword = "Passwords did not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setApiMessage("");

        if (!validateForm()) {
            return;
        }

        try {

            setLoading(true);

            const response = await resetPasswordAPI({
                email: email,
                otp: resetData.otp.trim(),
                newPassword: resetData.newPassword,
                confirmPassword: resetData.confirmPassword
            });

            setApiMessage(response.message || "Password reset successfully.");

            navigate('/login', { replace: true });

        } catch (err) {

            const message =
                err.response?.data?.message ||
                "Unable to reset password. Please try again.";

            setApiMessage(message);

        } finally {
            setLoading(false);
        }
    };

    if (!email) {
        return (
            <div className="reset-container">
                <div className="reset-card">
                    <h2>Reset Password</h2>
                    <p>Please request an OTP first.</p>
                    <Link to="/forgot-password">Forgot Password?</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="reset-container">

            <div className="reset-card">

                <h2>Reset Password</h2>

                <p>Enter the OTP sent to your registered email.</p>

                <form onSubmit={handleSubmit}>

                    <div className="reset-form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            disabled
                        />
                    </div>

                    <div className="reset-form-group">
                        <label>OTP</label>
                        <input
                            type="text"
                            name="otp"
                            value={resetData.otp}
                            onChange={handleChange}
                            placeholder="Enter OTP"
                        />
                        {errors.otp && (
                            <p className="error-message">{errors.otp}</p>
                        )}
                    </div>

                    <div className="reset-form-group">
                        <label>New Password</label>
                        <input
                            type="password"
                            name="newPassword"
                            value={resetData.newPassword}
                            onChange={handleChange}
                            placeholder="Enter new password"
                        />
                        {errors.newPassword && (
                            <p className="error-message">{errors.newPassword}</p>
                        )}
                    </div>

                    <div className="reset-form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={resetData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm new password"
                        />
                        {errors.confirmPassword && (
                            <p className="error-message">{errors.confirmPassword}</p>
                        )}
                    </div>

                    {apiMessage && (
                        <p className="api-message">{apiMessage}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Resetting..." : "Reset Password"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default ResetPassword;
