import React from 'react';
import './UserDashboard.css';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

function UserDashboard() {

    const navigate = useNavigate();

    // Handle Logout
    const handleLogout = async () => {

        const token = localStorage.getItem("token");

        try {

            await api.post('/auth/logout');

        } catch (error) {

            console.error("Logout API error:", error);

        } finally {

            localStorage.removeItem("token");
            localStorage.removeItem("role");

            navigate("/login", { replace: true });
        }
    };

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="sidebar">

                <div className="sidebar-logo">
                    <span>📚</span>
                    <h2>Library System</h2>
                </div>

                <nav className="sidebar-menu">

                    <a href="#dashboard" className="active">
                        <span>🏠</span> Dashboard
                    </a>

                    <a href="#books">
                        <span>📖</span> Browse Books
                    </a>

                    <a href="#borrowed">
                        <span>📚</span> My Borrowed Books
                    </a>

                    <a href="#profile">
                        <span>👤</span> My Profile
                    </a>

                </nav>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                    >
                    <span>🚪</span> Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                {/* Header */}
                <header className="dashboard-header">

                    <div>
                        <h1>Dashboard</h1>
                        <p>Welcome back! Here's your library overview.</p>
                    </div>

                    <div className="user-info">
                        <span>👤</span>
                        <div>
                            <h4>Library User</h4>
                            <p>USER</p>
                        </div>
                    </div>

                </header>

                {/* Welcome Section */}
                <section className="dashboard-welcome">
                    <h2>Welcome to Your Library!</h2>
                    <p>Explore books, manage your borrowed books and enjoy reading.</p>
                </section>

                {/* Overview Cards */}
                <section className="dashboard-cards">

                    <div className="dashboard-card">
                        <span>📚</span>
                        <h3>Available Books</h3>
                        <h2>--</h2>
                    </div>

                    <div className="dashboard-card">
                        <span>📖</span>
                        <h3>My Borrowed Books</h3>
                        <h2>--</h2>
                    </div>

                    <div className="dashboard-card">
                        <span>⏰</span>
                        <h3>Due Books</h3>
                        <h2>--</h2>
                    </div>

                </section>

                {/* Recently Added Books */}
                <section className="recent-books">

                    <div className="section-heading">
                        <h2>Recently Added Books</h2>
                        <a href="#books">View All</a>
                    </div>

                    <div className="empty-books">
                        <span>📚</span>
                        <p>Book information will appear here.</p>
                    </div>

                </section>

            </main>

        </div>
    );
}

export default UserDashboard;
