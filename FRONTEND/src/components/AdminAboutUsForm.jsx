import React, { useState, useEffect } from 'react';
import axiosInstance from './../axiosConfig';
import { useNavigate } from 'react-router-dom';
import './AdminAbout.css';

function AdminAboutUsForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        our_story: '',
        what_we_do: '',
        founder_message: '',
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchAboutContent = async () => {
            try {
                const token = localStorage.getItem('adminToken');
                if (!token) {
                    navigate('/admin-login');
                    return;
                }

                // Use a GET request to fetch the existing data
                const response = await axiosInstance.get('/about', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (response.status === 200) {
                    setFormData(response.data);
                } else if (response.status === 404) {
                    // No content yet, form will be empty for initial creation
                    setMessage('No existing About Us content found. Please create it.');
                }
            } catch (err) {
                console.error('Error fetching About Us content:', err);
                setError(err.response?.data?.message || err.message || 'Failed to load content.');
            } finally {
                setLoading(false);
            }
        };
        fetchAboutContent();
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setMessage('');

        try {
            const token = localStorage.getItem('adminToken');
            if (!token) {
                navigate('/admin-login');
                return;
            }

            // Use a PUT request to update the content
            const response = await axiosInstance.put('/about', formData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 200) {
                setMessage('About Us content updated successfully!');
            } else {
                throw new Error(response.data.message || 'Failed to update content.');
            }
        } catch (err) {
            console.error('Error updating About Us content:', err);
            setError(err.response?.data?.message || err.message || 'An error occurred during update.');
        }
    };

    if (loading) {
        return (
            <div className="admin-container">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p className="loading-message">Loading About Us form...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-container">
            <div className="admin-form-wrapper">
                <div className="form-header">
                    <h1 className="form-title">Edit About Us Content</h1>
                    <p className="form-subtitle">Manage your company's story and information</p>
                </div>

                {error && (
                    <div className="alert alert-error">
                        <div className="alert-icon">⚠️</div>
                        <p>{error}</p>
                    </div>
                )}

                {message && (
                    <div className="alert alert-success">
                        <div className="alert-icon">✓</div>
                        <p>{message}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="admin-form">
                    <div className="form-group">
                        <label htmlFor="title" className="form-label">
                            Page Title
                            <span className="label-description">The main heading for your About Us page</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="About Us Title"
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="our_story" className="form-label">
                            Our Story
                            <span className="label-description">Tell your company's journey and history</span>
                        </label>
                        <textarea
                            id="our_story"
                            name="our_story"
                            value={formData.our_story}
                            onChange={handleChange}
                            placeholder="Tell your company's story here..."
                            rows="8"
                            required
                            className="form-textarea"
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label htmlFor="what_we_do" className="form-label">
                            What We Do
                            <span className="label-description">Describe your services and mission</span>
                        </label>
                        <textarea
                            id="what_we_do"
                            name="what_we_do"
                            value={formData.what_we_do}
                            onChange={handleChange}
                            placeholder="Describe your services and mission..."
                            rows="6"
                            required
                            className="form-textarea"
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label htmlFor="founder_message" className="form-label">
                            Founder's Message
                            <span className="label-description">A personal message from the founder</span>
                        </label>
                        <textarea
                            id="founder_message"
                            name="founder_message"
                            value={formData.founder_message}
                            onChange={handleChange}
                            placeholder="A personal message from the founder..."
                            rows="6"
                            required
                            className="form-textarea"
                        ></textarea>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                            <span className="btn-icon">💾</span>
                            Save About Us Content
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminAboutUsForm;