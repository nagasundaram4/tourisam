import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { supabase } from '../lib/supabase';

export default function ContactUs() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            // 1. Save to Supabase
            if (!supabase) {
                throw new Error('Supabase is not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.');
            }

            const { error: dbError } = await supabase
                .from('contact_messages')
                .insert([{
                    name: form.name,
                    email: form.email,
                    phone: form.phone || null,
                    message: form.message,
                }]);

            if (dbError) {
                throw new Error('Failed to save your message. Please try again.');
            }

            // 2. Send email via Resend API route
            try {
                const emailRes = await fetch('/api/send-email', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(form),
                });

                if (!emailRes.ok) {
                    console.warn('Email notification failed, but message was saved.');
                }
            } catch (emailErr) {
                console.warn('Email service unavailable:', emailErr);
            }

            setStatus({
                type: 'success',
                message: '✅ Thank you! Your message has been sent successfully. We\'ll get back to you soon!',
            });
            setForm({ name: '', email: '', phone: '', message: '' });
        } catch (err) {
            setStatus({
                type: 'error',
                message: `❌ ${err.message || 'Something went wrong. Please try again later.'}`,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="section contact-us" id="contact">
            <div className="container">
                <div className="section-title">
                    <h2>Contact Us</h2>
                    <p>Have a question or want to book a tour? We'd love to hear from you!</p>
                    <div className="decorative-line" />
                </div>

                <div className="contact-grid">
                    <div className="contact-info">
                        <h3>Get In Touch</h3>
                        <p>
                            Whether you need help planning your Madurai trip, want to customize
                            a tour package, or have any questions — our friendly team is here to help.
                        </p>

                        <div className="contact-details">
                            <div className="contact-detail-item">
                                <div className="contact-detail-icon"><FiMapPin /></div>
                                <div>
                                    <h4>Visit Us</h4>
                                    <p>123 Temple Street, Madurai,<br />Tamil Nadu 625001, India</p>
                                </div>
                            </div>
                            <div className="contact-detail-item">
                                <div className="contact-detail-icon"><FiMail /></div>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>info@maduraitourism.com</p>
                                </div>
                            </div>
                            <div className="contact-detail-item">
                                <div className="contact-detail-icon"><FiPhone /></div>
                                <div>
                                    <h4>Call Us</h4>
                                    <p>+91 98765 43210</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-wrapper">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    placeholder="Enter your phone number (optional)"
                                    value={form.phone}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Your Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    placeholder="Tell us about your travel plans or ask a question..."
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary form-submit-btn"
                                disabled={loading}
                            >
                                {loading ? (
                                    'Sending...'
                                ) : (
                                    <>
                                        <FiSend /> Send Message
                                    </>
                                )}
                            </button>

                            {status.message && (
                                <div className={`form-status ${status.type}`}>
                                    {status.message}
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
