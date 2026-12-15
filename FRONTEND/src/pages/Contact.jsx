import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        company: '',
        phone: ''
    });

    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const [responseMessage, setResponseMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setResponseMessage('');

        if (!formData.name || !formData.email || !formData.message) {
            setStatus('error');
            setResponseMessage('Please fill in all the required fields (*)');
            return;
        }

        try {
            const response = await fetch('https://formspree.io/f/xwpqqdqy', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setResponseMessage('✔ Message sent successfully!');
                setFormData({
                    name: '',
                    email: '',
                    subject: '',
                    message: '',
                    company: '',
                    phone: ''
                });
            } else {
                setStatus('error');
                setResponseMessage('❌ Failed to send. Please try again.');
            }
        } catch (err) {
            setStatus('error');
            setResponseMessage('❌ Network error. Please check your connection.');
        }
    };

    return (
        <section className="contact">
            <div className="container">
                <h1>Contact Us</h1>
                <p className="intro-text">
                    I welcome thoughtful conversations about AI, machine learning, philosophy,
                    leadership, research, speaking, or collaboration.
                </p>

                <div className="contact-form-section">
                    <h2>Send Us a Message</h2>

                    {status !== 'idle' && (
                        <p className={`status-message ${status}`}>
                            {responseMessage}
                        </p>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Your Name *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Your Email *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="company">Company (optional)</label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Phone (optional)</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject *</label>
                            <select
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select a Subject</option>
                                <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                                <option value="Philosophy & Ethics">Philosophy &amp; Ethics</option>
                                <option value="Leadership">Leadership</option>
                                <option value="Speaking or Writing">Speaking or Writing</option>
                                <option value="Collaboration">Collaboration</option>
                                <option value="General Inquiry">General Inquiry</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Your Message *</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="6"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="submit-button" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
