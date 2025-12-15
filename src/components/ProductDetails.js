import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Truck, Shield, Clock } from 'lucide-react';
import { fetchProductById, fetchProducts } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        const loadProduct = async () => {
            setLoading(true);
            const data = await fetchProductById(id);
            setProduct(data);

            if (data) {
                const allProducts = await fetchProducts(data.categoryId);
                const related = allProducts
                    .filter(p => p.id !== data.id)
                    .slice(0, 3);
                setRelatedProducts(related);
            }
            setLoading(false);
        };
        loadProduct();
    }, [id]);

    if (loading) return <div className="text-center" style={{ paddingTop: '5rem' }}>Loading...</div>;

    if (!product) {
        return (
            <div className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                Product not found
            </div>
        );
    }

    return (
        <div className="product-details">
            <div className="container">
                {/* Breadcrumb */}
                <button onClick={() => navigate(-1)} className="back-link btn-icon" style={{ borderRadius: '0', padding: 0 }}>
                    <ArrowLeft size={18} /> Back
                </button>

                <div className="product-layout">
                    {/* Images */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="product-image-container"
                    >
                        <img src={product.image} alt={product.name} className="product-image" />
                    </motion.div>

                    {/* Details */}
                    <div className="product-info">
                        <span className="hero-subtitle">Unique Handmade</span>
                        <h1>{product.name}</h1>
                        <p className="product-price">Rs. {product.price}</p>

                        <p style={{ marginBottom: '1rem' }}>
                            Experience the artistry of our handmade authentic pieces. Every detail is crafted with precision
                            and care, ensuring a unique addition to your space.
                        </p>
                        <ul style={{ margin: '0 0 2rem 1.25rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                            <li>Handcrafted by expert artisans</li>
                            <li>Premium quality materials</li>
                            <li>Unique, one-of-a-kind design</li>
                        </ul>

                        <button
                            onClick={() => addToCart(product)}
                            className="btn btn-submit"
                        >
                            <ShoppingBag size={20} />
                            Add to Cart
                        </button>

                        {/* Features Info */}
                        <div className="product-features">
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <Truck size={20} />
                                </div>
                                <p className="items-center">Fast Shipping</p>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <Shield size={20} />
                                </div>
                                <p className="items-center">Secure Payment</p>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <Clock size={20} />
                                </div>
                                <p className="items-center">24/7 Support</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div style={{ marginTop: '6rem' }}>
                        <div className="section-title">
                            <h3>You May Also Like</h3>
                            <div className="divider"></div>
                        </div>
                        <div className="grid">
                            {relatedProducts.map(rel => (
                                <Link to={`/product/${rel.id}`} key={rel.id} className="block group">
                                    <div className="card" style={{ height: '350px' }}>
                                        <img src={rel.image} alt={rel.name} className="card-img" />
                                        <div className="card-overlay">
                                            <h4 className="card-title" style={{ fontSize: '1.25rem' }}>{rel.name}</h4>
                                            <p style={{ color: 'var(--color-primary)' }}>Rs. {rel.price}</p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetails;
