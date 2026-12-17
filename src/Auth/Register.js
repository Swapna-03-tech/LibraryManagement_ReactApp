import React, { useState } from 'react';
import api from '../api/axiosConfig';
import './Register.css';
import { useNavigate } from 'react-router-dom';
import { registerAPI } from '../service/authService';

function Register() {

    const [userData, setUserData] = useState({
        username: "",
        password: "",
        email: "",
        roleName: "USER",
        phoneNumber: "",
        firstName: "",
        lastName: ""
    });

    const [errors, setErrors] = useState({});
    const [apiMessage, setApiMessage] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {

        const { name, value } = e.target;
        setUserData({
            ...userData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });
    };


    const validateForm = () => {

        let newErrors = {};

        if (!userData.firstName.trim()) {
            newErrors.firstName = "First name is required";
        }

        if (!userData.lastName.trim()) {
            newErrors.lastName = "Last name is required";
        }

        if (!userData.username.trim()) {
            newErrors.username = "Username is required";
        }

        if (!userData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
            newErrors.email = "Enter a valid email";
        }

        if (!userData.phoneNumber.trim()) {
            newErrors.phoneNumber = "Phone number is required";
        } else if (!/^\d{10}$/.test(userData.phoneNumber)) {
            newErrors.phoneNumber = "Enter a valid 10-digit phone number";
        }

        if (!userData.password) {
            newErrors.password = "Password is required";
        } else if (userData.password.length < 6) {
            newErrors.password = "Password must contain at least 6 characters";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async (e) => {

        e.preventDefault();

        setApiMessage("");

        if (!validateForm()) {
            return;
        }

        try {

            const response = await registerAPI(userData);

            setApiMessage(
                response.data.message || "Registration successful!"
            );

            navigate("/login");
            

        } catch (error) {

            if (error.response) {
                setApiMessage(
                    error.response.data.message || "Registration failed"
                );
            } else {
                setApiMessage("Unable to connect to the server");
            }
        }
    };

    return (
        <div className="register-container">

            <div className="register-card">

                <div className="register-header">
                    <h1>📚 Library Management System</h1>
                    <p>Create Your Account</p>
                </div>

                <form onSubmit={handleRegister}>

                    <div className="register-input">
                        <label>First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            placeholder="Enter first name"
                            value={userData.firstName}
                            onChange={handleChange}
                        />
                        {errors.firstName && (<p className="error-message">{errors.firstName}</p>)}

                    </div>

                    <div className="register-input">
                        <label>Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            placeholder="Enter last name"
                            value={userData.lastName}
                            onChange={handleChange}
                        />
                        {errors.lastName && <p className="error-message">{errors.lastName}</p>}
                    
                    </div>
                

                    <div className="register-input">
                        <label>Username</label>
                        <input
                            type="text"
                            name="username"
                            placeholder="Enter username"
                            value={userData.username}
                            onChange={handleChange}
                        />
                        {errors.username && <p className="error-message">{errors.username}</p>}

                    </div>

                    <div className="register-input">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            value={userData.email}
                            onChange={handleChange}
                        />
                        {errors.email && <p className="error-message">{errors.email}</p>}

                    </div>

                    <div className="register-input">
                        <label>Phone Number</label>
                        <input
                            type="text"
                            name="phoneNumber"
                            placeholder="Enter phone number"
                            value={userData.phoneNumber}
                            onChange={handleChange}
                        />
                        {errors.phoneNumber && <p className="error-message">{errors.phoneNumber}</p>}

                    </div>

                    <div className="register-input">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter password"
                            value={userData.password}
                            onChange={handleChange}
                        />
                        {errors.password && <p className="error-message">{errors.password}</p>}

                    </div>

                    <button type="submit" className="register-button">
                        Register
                    </button>

                </form>

                {apiMessage && (<p>{apiMessage}</p>)}

            </div>

        </div>
    );
}

export default Register;
