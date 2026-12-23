import React from 'react';
import './UserDashboard.css';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

import { logout } from '../redux/slices/authSlice';
import { useDispatch } from 'react-redux';
import { useState } from 'react';

function UserDashboard() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [showLookup, setShowLookup] = useState(false);
    const [showBookSection, setShowBookSection] = useState(false);
    const [showBooks, setShowBooks] = useState(false);

    // Handle Logout
    const handleLogout = async () => {

        try {
            await api.post('/auth/logout');

        } catch (error) {
            console.error("Logout API error:", error);

        } finally {
            dispatch(logout());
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

                    <div
                        className="sidebar-link"
                        onClick={() => setShowLookup(!showLookup)}>
                    
                        <span>📖</span>
                        <span>Look-up Data</span>
                        <span>{showLookup ? "▲" : "▼"}</span>
                    </div>

                    {showLookup && (
                        <div className="sidebar-submenu">

                            {/* Book Section */}
                            <div
                                className="sidebar-link"
                                onClick={() => setShowBookSection(!showBookSection)}>
                            
                                <span>📚</span>
                                <span>Book-section</span>
                                <span>{showBookSection ? "▲" : "▼"}</span>
                            </div>

                            {showBookSection && (
                                <div className="sidebar-submenu nested-submenu">

                                    {/* Books */}
                                    <div
                                        className="sidebar-link"
                                        onClick={() => setShowBooks(!showBooks)}>
                                    
                                        <span>📕</span>
                                        <span>Books</span>
                                        <span>{showBooks ? "▲" : "▼"}</span>
                                    </div>

                                    {showBooks && (
                                        <div className="sidebar-submenu nested-submenu">
                                            <Link to="/book/get-all">Get All Books</Link>
                                            <Link to="/book/add">Add Book</Link>
                                            <a href="#update-book">Update Book</a>
                                            <a href="#delete-book">Delete Book</a>
                                        </div>
                                    )}

                                    <a href="#category">Category</a>
                                    <a href="#author">Author</a>

                                </div>
                            )}


                        </div>
                    )}

                </nav>

                <button
                    className="logout-button"
                    onClick={handleLogout}>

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

        </div >
    );
}

export default UserDashboard;
