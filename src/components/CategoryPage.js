import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { fetchCategories, fetchProducts } from '../services/api';
import { useCart } from '../context/CartContext';

const CategoryPage = () => {
    const { id } = useParams();
    const [category, setCategory] = useState(null);
    const [categoryProducts, setCategoryProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart, setIsCartOpen } = useCart();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });

        const loadData = async () => {
            setLoading(true);
            const categories = await fetchCategories();
            const foundCategory = categories.find(cat => cat.id === id);
            setCategory(foundCategory);

            if (foundCategory) {
                const products = await fetchProducts(id);
                setCategoryProducts(products);
            }
            setLoading(false);
        };
        loadData();
    }, [id]);

    if (loading) return <div className="text-center" style={{ paddingTop: '5rem' }}>Loading...</div>;
    if (!category) return null;

    return (
        <div key={id} style={{ paddingTop: '5rem', minHeight: '100vh' }}> {/* Add key to force re-render */}
            {/* Hero for Category */}
            <div className="category-hero">
                <img src={category.image} alt={category.title} />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }}></div>
                <div className="category-hero-content">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                    >
                        {category.title}
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem', color: '#ccc' }}
                    >
                        {category.longDesc}
                    </motion.p>
                </div>
            </div>

            {/* Breadcrumb / Back */}
            <div className="container" style={{ padding: '4rem 2rem' }}>
                <Link to="/" className="back-link">
                    <ArrowLeft size={18} /> Back to Collections
                </Link>

                {/* Products Grid */}
                <div className="grid">
                    {categoryProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="card"
                        >
                            <Link to={`/product/${product.id}`} className="card-img-container">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="card-img"
                                />
                            </Link>

                            <div className="card-info">
                                <h3 className="card-title">{product.name}</h3>
                                <p className="card-price">Rs. {product.price}</p>
                            </div>

                            <button
                                onClick={() => {
                                    addToCart(product);
                                    setIsCartOpen(true);
                                }}
                                className="btn-add-cart"
                            >
                                Add to Cart
                            </button>
                        </motion.div>
                    ))}
                </div>

                {categoryProducts.length === 0 && (
                    <div className="text-center" style={{ padding: '5rem 0', color: '#888' }}>
                        <p>New collections coming soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryPage;
