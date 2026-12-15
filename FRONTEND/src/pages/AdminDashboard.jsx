import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminProjectManagement from "../components/AdminProjectManagement";
import AdminBlogManagement from "../components/AdminBlogManagement";
import AdminProjectForm from "../components/AdminProjectForm";
import AdminAboutUsForm from "../components/AdminAboutUsForm";
import AdminBlogForm from "../components/AdminBlogForm";
import { useTheme } from '../components/ThemeContext';
import './AdminDashboard.css';

function AdminDashboard() {
    const [isLoading, setIsLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [showBlogForm, setShowBlogForm] = useState(false);

    const navigate = useNavigate();
    const { isNightMode } = useTheme();

    useEffect(() => {
        const checkAdminStatus = async () => {
            try {
                const token = localStorage.getItem('adminToken');
                if (!token) {
                    setIsAdmin(false);
                    navigate('/admin-login');
                    return;
                }

                const adminRes = await fetch('/api/admin/check-admin', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                const adminData = await adminRes.json();

                if (adminRes.ok && adminData.isAdmin) {
                    setIsAdmin(true);
                } else {
                    setIsAdmin(false);
                    localStorage.removeItem('adminToken');
                    navigate('/admin-login');
                }
            } catch (error) {
                console.error('Error checking admin status:', error);
                setIsAdmin(false);
                localStorage.removeItem('adminToken');
                navigate('/admin-login');
            } finally {
                setIsLoading(false);
            }
        };

        checkAdminStatus();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            localStorage.removeItem('adminToken');
            navigate('/admin-login');
        } catch (error) {
            console.error('Error during logout:', error);
            localStorage.removeItem('adminToken');
            navigate('/admin-login');
        }
    };

    const toggleProjectForm = () => {
        setShowProjectForm(!showProjectForm);
        if (showBlogForm) setShowBlogForm(false);
    };

    const toggleBlogForm = () => {
        setShowBlogForm(!showBlogForm);
        if (showProjectForm) setShowProjectForm(false);
    };

    if (isLoading) {
        return (
            <div className="admin-loading">
                <div className="loading-spinner"></div>
                <p>Loading dashboard...</p>
            </div>
        );
    }

    if (!isAdmin) {
        return null;
    }

    return (
        <div className={`admin-dashboard ${isNightMode ? 'night-mode' : ''}`}>
            <div className="admin-container">
                <header className="admin-header">
                    <div className="header-content">
                        <div className="header-text">
                            <h1 className="admin-title">Admin Dashboard</h1>
                            <p className="admin-subtitle">Manage your content and monitor your platform</p>
                        </div>
                        <button className="logout-button" onClick={handleLogout}>
                            <span>Log out</span>
                        </button>
                    </div>
                </header>

                <main className="admin-main">
                    <section className="admin-card">
                        <div className="card-header">
                            <h2 className="card-title">Project Management</h2>
                            <p className="card-description">Create and manage your portfolio projects</p>
                        </div>
                        <div className="card-actions">
                            <button className="action-button primary" onClick={toggleProjectForm}>
                                {showProjectForm ? 'Hide Project Form' : 'Create New Project'}
                            </button>
                        </div>
                        {showProjectForm && (
                            <div className="form-container">
                                <AdminProjectForm onSuccess={() => setShowProjectForm(false)} />
                            </div>
                        )}
                        <div className="management-container">
                            <AdminProjectManagement />
                        </div>
                    </section>

                    <section className="admin-card">
                        <div className="card-header">
                            <h2 className="card-title">Blog Management</h2>
                            <p className="card-description">Write and publish blog articles</p>
                        </div>
                        <div className="card-actions">
                            <button className="action-button primary" onClick={toggleBlogForm}>
                                {showBlogForm ? 'Hide Blog Form' : 'Create New Blog'}
                            </button>
                        </div>
                        {showBlogForm && (
                            <div className="form-container">
                                <AdminBlogForm onSuccess={() => setShowBlogForm(false)} />
                            </div>
                        )}
                        <div className="management-container">
                            <AdminBlogManagement />
                        </div>
                    </section>

                    <section className="admin-card">
                        <div className="card-header">
                            <h2 className="card-title">About Us Management</h2>
                            <p className="card-description">Update your company information and team details</p>
                        </div>
                        <div className="form-container">
                            <AdminAboutUsForm />
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}

export default AdminDashboard;