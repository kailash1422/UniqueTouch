import React from 'react';
import { Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="contact-box" style={{ maxWidth: '1000px', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', padding: '3rem' }}>

                    {/* Contact Info Side */}
                    <div style={{ textAlign: 'left' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Connect With Us</h3>
                        <p style={{ marginBottom: '2rem' }}>Ready to add a unique touch to your home? Reach out to us directly.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <h4 style={{ color: 'var(--color-primary)', fontSize: '1rem', marginBottom: '0.5rem' }}>Instagram</h4>
                                <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '0.5rem' }}>Follow us for latest updates.</p>
                                <a href="https://www.instagram.com/unique.touch224/" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>@unique.touch224</a>
                            </div>

                            <div>
                                <h4 style={{ color: 'var(--color-primary)', fontSize: '1rem', marginBottom: '0.5rem' }}>WhatsApp</h4>
                                <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '0.5rem' }}>Chat for orders & inquiries.</p>
                                <a href="https://wa.me/message/PFP6LFNH2SONG1" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>Chat on WhatsApp</a>
                            </div>

                            <div>
                                <h4 style={{ color: 'var(--color-primary)', fontSize: '1rem', marginBottom: '0.5rem' }}>Email</h4>
                                <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '0.5rem' }}>Drop us a mail.</p>
                                <a href="mailto:uniquetouch2218@gmail.com" style={{ textDecoration: 'underline' }}>uniquetouch2218@gmail.com</a>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Send a Message</h3>
                        <form>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" className="form-input" placeholder="Your Name" />
                            </div>
                            <div className="form-group" style={{ marginTop: '1rem' }}>
                                <label>Email</label>
                                <input type="email" className="form-input" placeholder="Your Email" />
                            </div>

                            <div className="form-group" style={{ margin: '1rem 0 1.5rem' }}>
                                <label>Message</label>
                                <textarea className="form-input" rows="4" placeholder="Tell us about your custom order idea..."></textarea>
                            </div>

                            <button className="btn btn-submit" style={{ width: '100%' }}>
                                Send Message
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
