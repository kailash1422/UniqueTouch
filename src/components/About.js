import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/images/hero-bg.png';

const About = () => {
    return (
        <section id="about" style={{ background: 'var(--color-surface)' }}>
            <div className="container about-container">
                {/* Text Content */}
                <motion.div
                    className="about-text"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span style={{ color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>Our Story</span>
                    <h2 style={{ textAlign: 'left', marginTop: '0.5rem' }}>
                        Crafting Dreams <br /> into Reality
                    </h2>
                    <p>
                        Welcome to <strong>Unique Touch</strong>, where every piece tells a story of passion and creativity.
                        We specialize in handcrafted home decor that transforms houses into homes. Our journey began with a simple belief:
                        that handmade items carry a special energy and warmth that mass-produced goods simply cannot match.
                    </p>
                    <p>
                        Each creation is a labor of love, designed to bring joy and beauty into your daily life.
                        Whether it's a resin masterpiece or a delicate ceramic pot, quality and artistic excellence are at the heart of everything we do.
                    </p>

                    <div className="stats">
                        <div className="stat-item">
                            <h4>100+</h4>
                            <p>Unique Items</p>
                        </div>
                        <div className="stat-item">
                            <h4>100%</h4>
                            <p>Handmade</p>
                        </div>
                    </div>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    className="about-image"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <img src={heroBg} alt="About Unique Touch" className="about-img" />
                </motion.div>
            </div>
        </section>
    );
};

export default About;
