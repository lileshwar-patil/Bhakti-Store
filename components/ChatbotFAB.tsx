
import React from 'react';
import { motion } from 'framer-motion';
import { ChatIcon } from './icons/Icons';

interface ChatbotFABProps {
    onClick: () => void;
}

const ChatbotFAB: React.FC<ChatbotFABProps> = ({ onClick }) => {
    return (
        <motion.button
            onClick={onClick}
            className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-50 w-16 h-16 bg-orange-500 rounded-full shadow-2xl flex items-center justify-center text-white"
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            initial={{ scale: 0, y: 100 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
            <ChatIcon className="w-8 h-8" />
            <span className="absolute w-full h-full bg-orange-500 rounded-full animate-ping opacity-50"></span>
        </motion.button>
    );
};

export default ChatbotFAB;
