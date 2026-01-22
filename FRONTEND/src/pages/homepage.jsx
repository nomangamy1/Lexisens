import React, { useState, useEffect } from 'react';
import './homepage.css';

function Homepage() {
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
                const response = await fetch('http://localhost:5000/api/solutions'); 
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
                const response = await fetch('http://localhost:5000/api/services'); 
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
            const response = await fetch('http://localhost:5000/api/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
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
            role: "Founder & CTO",
            image: "/ian.jpg",
            description: "AI specialist and business strategist with deep expertise in Artificial Intelligence and machine learning specifically focusing with Natural Language processing  to provide healthcare and Business solutions.",
            expertise: [ "Backend Developement","Machine Learning", "Natural Language Processing", "Healthcare Tech", "Business Strategy", "Product Management"]
        },
     {
    id: 1,
    name: "Brian Mwalish",
    role: "co-Founder & CEO",
    image: "/brian.jpg", //  relative path from public folder
    description: "Experienced software engineer with 4+ years in full-stack development and AI integration. Specializes in scalable application architecture and emerging technologies.",
    expertise: ["Full-Stack Development", "Graphics Design", "System Architecture", "Cloud Computing"]
}

       
    ];

    return (
        <div className="homepage">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <h1>Karibu Lexisens......</h1>
                    <p>Empowering Healthcare, Business & Government with Advanced AI Solutions</p>
                    <button 
                        className="cta-button"
                        onClick={() => window.location.href = "/about"}
                    >
                        Discover More
                    </button>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <div className="container">
                    <div className="mission-section-content">
                        <div className="mission-description">
                            <h2>Our Mission</h2>
                            <p>At the forefront of AI and software engineering, our mission is to empower healthcare, businesses,
                                and government sectors by seamlessly integrating advanced AI models into scalable, impactful applications.
                                We are dedicated to solving real-world problems with innovative,
                                trustworthy technology that makes a lasting difference worldwide.</p>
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
                        <h2>Meet Our Founders</h2>
                        <p>The visionary leaders driving innovation and excellence at Lexisens</p>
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
                            <h2>Our Methodology</h2>
                            <p>Lexisens Being a software development start-up company offers a suitable agile environment for its client,
                                we work hand to hand to ensure that clients collaborate with us,sharing their ideas while we transform it
                                from a concept to a fully functional product,that meets their needs and expectations.
                                Our agile methodology ensures that we are flexible and responsive to changes, allowing us to adapt quickly
                                to evolving requirements and deliver high-quality software solutions efficiently.
                                We prioritize client satisfaction and strive to build long-term partnerships by delivering exceptional value.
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
                            <h2>Our Solutions</h2>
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
                            <h2>Services we Offer</h2>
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
                            <h3>Subscribe to our Newsletter</h3>
                            <p>Stay updated with our latest news and offerings by subscribing to our newsletter.</p>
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