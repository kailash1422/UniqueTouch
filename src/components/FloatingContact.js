import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../assets/images/UtLogo.png';

const FloatingContact = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleChat = () => setIsOpen(!isOpen);

    const handleSend = (e) => {
        e.preventDefault();
        const input = document.getElementById('chat-input');
        if (input && input.value.trim() !== "") {
            // Send specific message
            window.open(`https://wa.me/message/PFP6LFNH2SONG1?text=${encodeURIComponent(input.value)}`, '_blank');
            input.value = "";
        } else {
            // Open default chat
            window.open('https://wa.me/message/PFP6LFNH2SONG1', '_blank');
        }
    };

    return (
        <>
            <motion.div
                className={`floating-btn ${isOpen ? 'open' : ''}`}
                onClick={toggleChat}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="chat-widget"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    >
                        <div className="chat-header">
                            <div className="flex items-center gap-2">
                                <div className="chat-avatar">
                                    <img src={logoImg} alt="UT" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div>
                                    <h4>Unique Touch Support</h4>
                                    <span className="status-indicator">Online</span>
                                </div>
                            </div>
                        </div>
                        <div className="chat-body">
                            <p className="chat-message received">Hello! 👋 How can we help you add a unique touch to your home today?</p>
                        </div>
                        <form className="chat-footer" onSubmit={handleSend}>
                            <input type="text" id="chat-input" placeholder="Type a message..." autoComplete="off" />
                            <button type="submit">
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FloatingContact;
