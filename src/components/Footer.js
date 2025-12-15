import React from 'react';
import { Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/UtLogo.png';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                {/* Column 1: Brand / Collections */}
                <div className="footer-col">
                    <Link to="/" style={{ display: 'block', marginBottom: '1.5rem' }}>
                        <img src={logoImg} alt="Unique Touch" style={{ height: '70px', width: 'auto' }} />
                    </Link>
                    <h4 className="footer-heading">UNIQUE TOUCH</h4>
                    <ul className="footer-links">
                        <li><Link to="/category/resin-art">Resin Art</Link></li>
                        <li><Link to="/category/acrylic-art">Acrylic Art</Link></li>
                        <li><Link to="/category/crochet-art">Crochet Rituals</Link></li>
                        <li><Link to="/category/ceramic-art">Ceramic Wellness</Link></li>
                        <li><Link to="/category/candle-art">Candle Therapy</Link></li>
                        <li><Link to="/#about">Our Story</Link></li>
                        <li><Link to="/">Blogs</Link></li>
                    </ul>
                </div>

                {/* Column 2: Customer Service */}
                <div className="footer-col">
                    <h4 className="footer-heading">CUSTOMER SERVICE</h4>
                    <ul className="footer-links">
                        <li><Link to="/">Shipping Policy</Link></li>
                        <li><Link to="/">Return Policy</Link></li>
                        <li><Link to="/">Privacy Policy</Link></li>
                        <li><Link to="/">Terms & Conditions</Link></li>
                        <li><Link to="/">Track Order</Link></li>
                        <li><Link to="/#contact">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Column 3: Media / Contact */}
                <div className="footer-col">
                    <div style={{ marginBottom: '2rem' }}>
                        <h4 className="footer-heading footer-micro-heading">MEDIA</h4>
                        <p className="footer-text">uniquetouch2218@gmail.com</p>
                    </div>

                    <div>
                        <h4 className="footer-heading footer-micro-heading">STAY IN TOUCH</h4>
                        <div className="socials">
                            <a href="https://www.instagram.com/unique.touch224/" target="_blank" rel="noreferrer"><Instagram size={18} /></a>
                            <a href="https://wa.me/message/PFP6LFNH2SONG1" target="_blank" rel="noreferrer"><Mail size={18} /></a>
                        </div>
                    </div>
                </div>

                {/* Column 4: Newsletter */}
                <div className="footer-col newsletter-col">
                    <h4 className="footer-heading input-label">YES, I WANT TO HEAR ABOUT SPECIAL OFFERS AND INSIDER PERKS</h4>
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email address..." className="newsletter-input" />
                        <button type="submit" className="newsletter-btn">SIGN UP</button>
                    </form>
                </div>
            </div>

            {/* Decorative Footer Bottom (Illustration placeholder) */}
            <div className="footer-decoration">
                {/* This would be the SVG/Image of the village/waves */}
                <div className="footer-waves"></div>
            </div>

            <div className="container copyright text-center">
                <p>&copy; {new Date().getFullYear()} Unique Touch. All rights reserved.</p>
                <p style={{ fontSize: '0.7rem', marginTop: '0.2rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Designed by Kailash Mali</p>
            </div>
        </footer>
    );
};

export default Footer;
