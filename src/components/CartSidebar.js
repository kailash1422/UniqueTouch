import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartSidebar = () => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="cart-overlay"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="cart-drawer"
                    >
                        {/* Header */}
                        <div className="cart-header">
                            <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                                <ShoppingBag size={20} className="text-primary" />
                                Your Cart
                            </h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="btn-icon"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="cart-items">
                            {cart.length === 0 ? (
                                <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: '#888' }}>
                                    <ShoppingBag size={48} style={{ opacity: 0.2 }} />
                                    <p style={{ margin: 0 }}>Your cart is empty.</p>
                                    <button
                                        onClick={() => setIsCartOpen(false)}
                                        style={{ color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                                    >
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.id} className="cart-item">
                                        <div style={{ flexShrink: 0 }}>
                                            <img src={item.image} alt={item.name} className="cart-item-img" />
                                        </div>

                                        <div className="cart-item-info">
                                            <div>
                                                <h3 style={{ fontSize: '1rem', fontWeight: 500, margin: 0, color: '#fff' }}>{item.name}</h3>
                                                <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)', margin: 0 }}>Rs. {item.price}</p>
                                            </div>

                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                                                <div className="quantity-controls">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="btn-icon"
                                                        style={{ padding: '0.25rem' }}
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span style={{ fontSize: '0.85rem', fontWeight: 500, width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="btn-icon"
                                                        style={{ padding: '0.25rem' }}
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="btn-icon"
                                                    style={{ color: '#888' }}
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="cart-footer">
                                <div className="cart-total">
                                    <span>Subtotal</span>
                                    <span className="text-primary">Rs. {cartTotal.toFixed(2)}</span>
                                </div>
                                <p style={{ fontSize: '0.75rem', textAlign: 'center', color: '#888', marginBottom: '1rem' }}>Shipping & taxes calculated at checkout</p>
                                <button className="btn btn-submit" style={{ width: '100%' }}>
                                    Checkout
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartSidebar;
