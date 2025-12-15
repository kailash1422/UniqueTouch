import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fetchCategories } from '../services/api';

const Collections = () => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const loadCategories = async () => {
            const data = await fetchCategories();
            setCategories(data);
        };
        loadCategories();
    }, []);

    if (categories.length === 0) {
        return (
            <section id="collections">
                <div className="container text-center">
                    <h2>Loading Collections...</h2>
                </div>
            </section>
        );
    }

    return (
        <section id="collections">
            <div className="container">
                <div className="section-title">
                    <h2>Our Collections</h2>
                    <div className="divider"></div>
                    <p>Curated categories for every taste.</p>
                </div>

                <div className="bento-grid">
                    {categories.map((cat, index) => (
                        <Link
                            to={`/category/${cat.id}`}
                            key={cat.id}
                            className={`bento-item ${cat.size || 'medium'}`}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bento-card"
                            >
                                <img src={cat.image} alt={cat.title} className="bento-img" />

                                <div className="bento-overlay">
                                    <div className="bento-content">
                                        <h3>{cat.title}</h3>
                                        <p>{cat.desc}</p>
                                        <span className="explore-link">Explore</span>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collections;
