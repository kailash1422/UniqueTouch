import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import Hero from './Hero';
import TrustSection from './TrustSection';
import { ArrowRight, Star } from 'lucide-react';
import { fetchProducts } from '../services/api';
import { useCart } from '../context/CartContext';

// Import images for sections
import storyImg from '../assets/images/ceramic.png'; // Placeholder for story
import insta1 from '../assets/images/resin.png';
import insta2 from '../assets/images/candle.png';
import insta3 from '../assets/images/crochet.png';
import insta4 from '../assets/images/crystal.png';

const Home = () => {
    const location = useLocation();
    const [bestSellers, setBestSellers] = useState([]);
    const { addToCart, setIsCartOpen } = useCart();

    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [location]);

    useEffect(() => {
        const loadProducts = async () => {
            const products = await fetchProducts();
            // Just pick 4 random products as best sellers for now
            setBestSellers(products.slice(0, 4));
        };
        loadProducts();
    }, []);

    return (
        <div className="home">
            <Hero />

            {/* Match Screenshot: Categories Section (replacing old Collections component for home) */}
            <section className="section-categories container text-center">
                <div className="section-title">
                    <h2>Our Categories</h2>
                    <div className="divider"></div>
                </div>
                <div className="categories-grid">
                    <Link to="/category/resin-art" className="category-item">
                        <img src="/images/resin.png" alt="Resin Art" />
                        <h3>Resin Art</h3>
                        <button>Shop Now</button>
                    </Link>
                    <Link to="/category/ceramic-art" className="category-item">
                        <img src="/images/ceramic-pot.png" alt="Ceramics" />
                        <h3>Ceramics</h3>
                        <button>Shop Now</button>
                    </Link>
                    <Link to="/category/candle-art" className="category-item">
                        <img src="/images/candle.png" alt="Candles" />
                        <h3>Candles</h3>
                        <button>Shop Now</button>
                    </Link>
                    <Link to="/category/crochet-art" className="category-item">
                        <img src="/images/crochet.png" alt="Crochet" />
                        <h3>Crochet</h3>
                        <button>Shop Now</button>
                    </Link>
                </div>
            </section>

            {/* Match Screenshot: Our Story Section */}
            <section id="about" className="section-story">
                <div className="container story-container">
                    <div className="story-content">
                        <h2>Our Story</h2>
                        <div className="divider-left"></div>
                        <p>
                            Unique Touch begins with a passion for the handmade. Inspired by the raw beauty of nature
                            and the elegance of modern design, we craft items that tell a story.
                        </p>
                        <p>
                            From the fluid swirls of our resin art to the comforting warmth of our hand-poured candles,
                            every piece is created to bring a sense of peace and luxury to your home.
                        </p>
                        <Link to="/#about" className="btn btn-outline" style={{ marginTop: '1rem' }}>Read More</Link>
                    </div>
                    <div className="story-image">
                        <img src={storyImg} alt="Our Story" />
                    </div>
                </div>
            </section>

            {/* Match Screenshot: Best Sellers */}
            <section id="bestsellers" className="section-bestsellers container">
                <div className="section-title">
                    <h2>Best Sellers</h2>
                    <div className="divider"></div>
                    <p>Customer favorites that never go out of style.</p>
                </div>
                <div className="grid product-grid">
                    {bestSellers.map(product => (
                        <Link to={`/product/${product.id}`} key={product.id} className="card">
                            <div className="card-img-container">
                                <img src={product.image} alt={product.name} className="card-img" />
                            </div>
                            <div className="card-info">
                                <h3 className="card-title">{product.name}</h3>
                                <p className="card-price">Rs. {product.price}</p>
                            </div>
                            <button
                                className="btn-add-cart"
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    addToCart(product);
                                    setIsCartOpen(true);
                                }}
                            >
                                Add to Cart
                            </button>
                        </Link>
                    ))}
                </div>
                <div className="text-center" style={{ marginTop: '3rem' }}>
                    <Link to="/collections" className="btn">View All Products</Link>
                </div>
            </section>

            <TrustSection />

            {/* Match Screenshot: Testimonials */}
            <section>
                <div className="container text-center">
                    <h2>What Customers Are Saying</h2>
                    <div className="testimonial-card">
                        <div className="stars">
                            <Star fill="#EE9B8F" stroke="#EE9B8F" size={20} />
                            <Star fill="#EE9B8F" stroke="#EE9B8F" size={20} />
                            <Star fill="#EE9B8F" stroke="#EE9B8F" size={20} />
                            <Star fill="#EE9B8F" stroke="#EE9B8F" size={20} />
                            <Star fill="#EE9B8F" stroke="#EE9B8F" size={20} />
                        </div>
                        <p className="testimonial-text">"The resin coaster set I bought is absolutely stunning. It fits my living room aesthetic perfectly!"</p>
                        <p className="testimonial-author">- Priyanshi Sharma</p>
                    </div>
                </div>
            </section>

            {/* Match Screenshot: Follow Us */}
            <section className="section-insta container text-center">
                <h2>Follow Us</h2>
                <p style={{ marginBottom: '2rem' }}>@unique.touch224</p>
                <div className="insta-grid">
                    <img src={insta1} alt="Instagram 1" />
                    <img src={insta2} alt="Instagram 2" />
                    <img src={insta3} alt="Instagram 3" />
                    <img src={insta4} alt="Instagram 4" />
                </div>
            </section>

            <section id="contact" className="container" style={{ marginBottom: '5rem' }}>
                <div className="contact-box">
                    <div className="section-title">
                        <h2>Get In Touch</h2>
                        <div className="divider"></div>
                    </div>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" className="form-input" placeholder="Your Name" />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" className="form-input" placeholder="Your Email" />
                        </div>
                    </div>
                    <div className="form-group" style={{ marginBottom: '2rem' }}>
                        <label>Message</label>
                        <textarea className="form-input" rows="4" placeholder="How can we help?"></textarea>
                    </div>
                    <button className="btn" style={{ width: '100%' }}>Send Message</button>
                </div>
            </section>
        </div>
    );
};

export default Home;
