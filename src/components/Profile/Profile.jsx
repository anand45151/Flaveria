import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import './Profile.css';

const Profile = () => {
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();
    const [animateIn, setAnimateIn] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
        const t = setTimeout(() => setAnimateIn(true), 50);
        return () => clearTimeout(t);
    }, [user, loading, navigate]);

    if (loading) return <div className="profile-loading">Loading your profile...</div>;
    if (!user) return null;

    return (
        <div className={`profile-page ${animateIn ? 'show' : ''}`}>
            <Header />
            <div className="profile-main">
                <div className="profile-container">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="profile-title">
                            <h1>Welcome, {user.name}!</h1>
                            <p className="profile-badge">{user.role.toUpperCase()}</p>
                        </div>
                    </div>

                    <div className="profile-content">
                        <div className="profile-info-grid">
                            <div className="info-item">
                                <label>Full Name</label>
                                <p>{user.name}</p>
                            </div>
                            <div className="info-item">
                                <label>Email Address</label>
                                <p>{user.email}</p>
                            </div>
                            <div className="info-item">
                                <label>Phone Number</label>
                                <p>{user.phone || 'Not provided'}</p>
                            </div>
                            <div className="info-item">
                                <label>Account Verified</label>
                                <p>✅ Verified</p>
                            </div>
                        </div>

                        <div className="profile-actions">
                            <button className="edit-btn" onClick={() => alert('Edit Profile coming soon!')}>
                                Edit Profile
                            </button>
                            <button className="logout-btn-full" onClick={logout}>
                                Sign Out
                            </button>
                        </div>
                    </div>

                    <div className="profile-footer-stats">
                        <div className="stat-card">
                            <h3>0</h3>
                            <p>Orders</p>
                        </div>
                        <div className="stat-card">
                            <h3>0</h3>
                            <p>Reservations</p>
                        </div>
                        <div className="stat-card">
                            <h3>Premium</h3>
                            <p>Membership</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Profile;
