import React, { useState, useEffect } from 'react';
import './AboutUs.css';

const AboutUs = () => {
    const [aboutContent, setAboutContent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAboutContent = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/about');
                
                if (!response.ok) {
                    if (response.status === 404) {
                        throw new Error("About Us content not found.");
                    }
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setAboutContent(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAboutContent();
    }, []); 

    if (loading) {
        return (
            <div className="about-us-container">
                <div className="loading-state">
                    <div className="loading-spinner"></div>
                    <div className="loading-skeleton">
                        <div className="skeleton-title"></div>
                        <div className="skeleton-content">
                            <div className="skeleton-line"></div>
                            <div className="skeleton-line"></div>
                            <div className="skeleton-line short"></div>
                        </div>
                        <div className="skeleton-content">
                            <div className="skeleton-line"></div>
                            <div className="skeleton-line"></div>
                        </div>
                    </div>
                    <p className="loading-text">Loading About Us content...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="about-us-container">
                <div className="error-state">
                    <div className="error-icon">⚠</div>
                    <h2 className="error-title">Something went wrong</h2>
                    <p className="error-message">Error: {error}</p>
                    <button className="retry-button" onClick={() => window.location.reload()}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (!aboutContent) {
        return (
            <div className="about-us-container">
                <div className="no-content-state">
                    <div className="no-content-icon">📝</div>
                    <h2 className="no-content-title">No Content Available</h2>
                    <p className="no-content-message">No About Us content available. Please add it via the admin panel.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="about-us-container">
            <div className="hero-section">
                <div className="hero-background"></div>
                <div className="hero-content">
                    <h1 className="about-us-title">{aboutContent.title || 'About Us'}</h1>
                    <div className="hero-divider"></div>
                </div>
            </div>

            <div className="content-wrapper">
                <section className="content-section our-story-section">
                    <div className="section-header">
                        <div className="section-icon">📖</div>
                        <h2 className="section-title">Our Story</h2>
                    </div>
                    <div className="section-content">
                        <p className="section-text">{aboutContent.our_story}</p>
                    </div>
                </section>

                <section className="content-section what-we-do-section">
                    <div className="section-header">
                        <div className="section-icon">🚀</div>
                        <h2 className="section-title">What We Do</h2>
                    </div>
                    <div className="section-content">
                        <p className="section-text">{aboutContent.what_we_do}</p>
                    </div>
                </section>

                <section className="content-section founder-message-section highlight-section">
                    <div className="section-header">
                        <div className="section-icon">💭</div>
                        <h2 className="section-title">A Message from Our Founder</h2>
                    </div>
                    <div className="founder-quote">
                        <div className="quote-mark">"</div>
                        <blockquote className="quote-content">
                            <p className="quote-text">{aboutContent.founder_message}</p>
                            <footer className="quote-author">
                                <div className="author-avatar">IC</div>
                                <div className="author-info">
                                    <span className="author-name">Ian Chege</span>
                                    <span className="author-title">Founder & CEO</span>
                                </div>
                            </footer>
                        </blockquote>
                    </div>
                </section>

                {aboutContent.updated_at && (
                    <div className="metadata-section">
                        <div className="last-updated">
                            <span className="update-icon">🕒</span>
                            Last updated: {new Date(aboutContent.updated_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AboutUs;