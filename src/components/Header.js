import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, Heart, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import logoImg from '../assets/images/UtLogo.png';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { setIsCartOpen, cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Shop All', path: '/collections' },
        { name: 'Best Sellers', path: '/#bestsellers' }, // Anchors to Home section
        { name: 'Value Combos', path: '/collections' },
        { name: 'Bath Rituals', path: '/category/ceramic-art' }, // Mapping to existing category as placeholder
        { name: 'Everyday Wellness', path: '/category/candle-art' },
        { name: 'Gifting Rituals', path: '#' },
        { name: 'Feeding Rituals', path: '#' },
        { name: 'Club Membership', path: '#' },
        { name: 'Blogs', path: '#' },
    ];

    return (
        <header className={`header-wrapper ${scrolled ? 'scrolled' : ''}`}>
            {/* 1. Announcement Bar */}
            <div className="announcement-bar">
                <div className="announcement-text">
                    <span>Get 15% Discount on every order above ₹999. Sign In or Join Vatsalya Club</span>
                    <span className="separator">|</span>
                    <span>Avail 10% off on First Purchase - FIRST10</span>
                    <span className="separator">|</span>
                    <span>Shop for ₹2999, Grab 2 Free Gifts</span>
                </div>
            </div>

            {/* 2. Main Header (Logo & Icons) */}
            <div className="main-header container">
                {/* Left Spacer for centering logo (Desktop) */}
                <div className="header-left d-none d-md-block"></div>

                {/* Centered Logo */}
                <Link to="/" className="logo-centered">
                    <img src={logoImg} alt="Unique Touch" className="logo-img" />
                </Link>

                {/* Right Icons */}
                <div className="header-right">
                    <div className="search-bar-wrapper">
                        <input type="text" placeholder="Search..." className="search-input" />
                        <Search size={18} className="search-icon" />
                    </div>
                    <button className="btn-icon"><Heart size={20} /></button>
                    <button className="btn-icon"><User size={20} /></button>
                    <button className="btn-icon relative" onClick={() => setIsCartOpen(true)}>
                        <ShoppingBag size={20} />
                        {cartCount > 0 && <span className="badge">{cartCount}</span>}
                    </button>
                    <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* 3. Bottom Navigation (Desktop) */}
            <nav className="bottom-nav container">
                <ul className="nav-list">
                    {navLinks.map((link, index) => (
                        <li key={index}>
                            <Link to={link.path}>{link.name}</Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Mobile Nav Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        className="mobile-nav-drawer"
                    >
                        <div className="mobile-nav-header">
                            <h3>Menu</h3>
                            <button onClick={() => setMobileMenuOpen(false)}><X size={24} /></button>
                        </div>
                        <ul className="mobile-nav-list">
                            {navLinks.map((link, index) => (
                                <li key={index}>
                                    <Link to={link.path} onClick={() => setMobileMenuOpen(false)}>{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
