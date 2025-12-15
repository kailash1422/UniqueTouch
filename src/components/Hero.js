import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="hero-subtitle">Handmade with Passion</span>
                    <h1 className="hero-title">
                        The Touch of <br />
                        <span>Uniqueness</span>
                    </h1>
                    <p className="hero-desc">
                        Discover our exclusive collection of Resin Art, Acrylics, Crochet, Crystal Bags, and more.
                        Elevate your home with art that speaks.
                    </p>

                    <motion.a
                        href="#collections"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn"
                    >
                        Explore Collection
                        <ArrowRight size={18} />
                    </motion.a>
                </motion.div>
            </div>

            {/* Right Side Image */}
            <div className="hero-image-side"></div>
        </section>
    );
};

export default Hero;
