import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './homepage.css';

function Homepage() {
    const navigate = useNavigate();
    const [solutions, setSolutions] = useState([]);
    const [services, setServices] = useState([]);
    const [loadingSolutions, setLoadingSolutions] = useState(true);
    const [loadingServices, setLoadingServices] = useState(true);
    const [errorSolutions, setErrorSolutions] = useState(null);
    const [errorServices, setErrorServices] = useState(null);
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [errorSubscription, setErrorSubscription] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    useEffect(() => {
        const fetchSolutions = async () => {
            try {
                const response = await fetch('/api/solutions');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setSolutions(data);
            } catch (err) {
                console.error("Failed to fetch solutions:", err);
                setErrorSolutions(err);
            } finally {
                setLoadingSolutions(false);
            }
        };

        fetchSolutions();
    }, []);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await fetch('/api/services');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setServices(data);
            } catch (err) {
                console.error("Failed to fetch services:", err);
                setErrorServices(err);
            } finally {
                setLoadingServices(false);
            }
        };

        fetchServices();
    }, []); 
    
    useEffect(() => {
        if (isSubscribed) { 
            setMessage('Thank you for subscribing!');
            setErrorSubscription(null);
            setEmail(''); 
        }
    }, [isSubscribed]);

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        setMessage('');
        setErrorSubscription(null);
        setIsSubscribed(false);
    };

    const handleSubscribe = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorSubscription(null);
        setMessage('');

        try {
            const response = await fetch('/api/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, endpoint: 'lexisens-newsletter' }),
            });
            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            setIsSubscribed(true);
        } catch (err) {
            console.error("Failed to subscribe:", err);
            setErrorSubscription(err);
            setMessage(err.message || 'An error occurred while subscribing.');
            setIsSubscribed(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    const stakeholders = [
         {
            id: 2,
            name: "Kiplimo.Ian.Chege",
            role: "AI & Machine Learning Writer",
            image: "/ian.jpg",
            description: "Exploring machine learning and artificial intelligence through responsible practice, philosophical inquiry, and the principles of good leadership.",
            expertise: ["Machine Learning", "Artificial Intelligence", "Philosophy", "Leadership", "Natural Language Processing", "Ethical Technology"]
        },
    ];

    return (
        <div className="homepage">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <h1>Ideas for a thoughtful future.</h1>
                    <p>Insights on artificial intelligence, machine learning, philosophy, and leadership for people building what comes next.</p>
                    <div className="hero-actions">
                        <button
                            className="cta-button"
                            onClick={() => navigate('/blogs')}
                        >
                            Read the Blog
                        </button>
                        <button
                            className="cta-button cta-secondary"
                            onClick={() => navigate('/about')}
                        >
                            About Lexisens
                        </button>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <div className="container">
                    <div className="mission-section-content">
                        <div className="mission-description">
                            <h2>My Mission</h2>
                            <p>To make artificial intelligence easier to understand, examine its human consequences,
                                and connect technical progress with philosophy and good leadership.
                                Lexisens is a place for clear thinking, practical learning, and ideas that serve people.</p>
                        </div>
                        <div className="mission-image-container">
  <img
    src="/mission.jpg"
    alt="Our mission at Lexisens"
    className="mission-image"
  />
</div>

                    </div>
                </div>
            </section>

            {/* Stakeholders Section */}
            <section className="stakeholders-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Meet the Voice Behind Lexisens</h2>
                        <p>Machine learning, philosophy, and leadership explored through one thoughtful perspective</p>
                    </div>
                    
                    <div className="stakeholders-grid">
                        {stakeholders.map((stakeholder) => (
                            <div key={stakeholder.id} className="stakeholder-card">
                                <img 
                                    src={stakeholder.image} 
                                    alt={stakeholder.name}
                                    className="stakeholder-image"
                                />
                                <div className="stakeholder-info">
                                    <h3>{stakeholder.name}</h3>
                                    <p className="stakeholder-role">{stakeholder.role}</p>
                                    <p className="stakeholder-description">{stakeholder.description}</p>
                                    <div className="expertise-section">
                                        <h4>Expertise:</h4>
                                        <div className="expertise-tags">
                                            {stakeholder.expertise.map((skill, index) => (
                                                <span key={index} className="expertise-tag">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Methodology Section */}
            <section className="methodology-section">
                <div className="container">
                    <div className="methodology">
                        <div className="lexisens-methodology">
                            <img src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop" alt='Agile Methodology' className='methodology-img' />
                        </div>
                        <div className="Lexisens-methodology-Description">
                            <h2>How I Think</h2>
                            <p>I approach ideas at the intersection of knowledge and purpose: learn deeply, question assumptions,
                                test what is useful, and communicate with clarity. Whether the subject is machine learning,
                                ethics, or leadership, the goal is the same—to turn insight into responsible action.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Solutions Section */}
            <section className="solutions-section">
                <div className="container">
                    <div className="solutions">
                        <div className="solutions-content">
                            <h2>Core Interests</h2>
                            {loadingSolutions ? (
                                <p className="loading">Loading solutions...</p>
                            ) : errorSolutions ? (
                                <p className="error">Error loading solutions: {errorSolutions.message}</p>
                            ) : (
                                <div className="solutions-grid">
                                    {solutions.map(solution => (
                                        <div key={solution.id} className="solution-card">
                                            <h3>{solution.name}</h3>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <div className="container">
                    <div className="services">
                        <div className="services-content">
                            <h2>What You’ll Find Here</h2>
                            {loadingServices ? (
                                <p className="loading">Loading services...</p>
                            ) : errorServices ? (
                                <p className="error">Error loading services: {errorServices.message}</p>
                            ) : (
                                <div className="services-grid">
                                    {services.map(service => (
                                        <div key={service.id} className="service-card">
                                            <h3>{service.name}</h3>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="newsletter-section">
                <div className="container">
                    <div className="contact">
                        <div className="contact-content">
                            <h3>Join the Conversation</h3>
                            <p>Get updates on new AI, philosophy, and leadership ideas published on Lexisens.</p>
                            <form onSubmit={handleSubscribe} className="newsletter-form">
                                <input
                                    type="email"
                                    placeholder="kiplimochege@gmail.com"
                                    value={email}
                                    onChange={handleEmailChange}
                                    className="newsletter-input"
                                    required
                                />
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting || isSubscribed}
                                    className="newsletter-button"
                                >
                                    {isSubmitting ? 'Subscribing...' : (isSubscribed ? 'Subscribed' : 'Subscribe')}
                                </button>
                            </form>
                            {message && (
                                <p className={`message ${isSubscribed ? 'success' : 'error'}`}>
                                    {message}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Homepage;