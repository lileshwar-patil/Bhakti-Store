
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { PREFILLED_QUESTIONS } from '../constants';
import { SendIcon, OmIcon } from './icons/Icons';

interface ChatbotModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ChatbotModal: React.FC<ChatbotModalProps> = ({ isOpen, onClose }) => {
    const { chatHistory, addChatMessage } = useAppContext();
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [chatHistory]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            addChatMessage({ text: input, sender: 'user' });
            setInput('');
        }
    };
    
    const handlePrefilledQuestion = (question: string) => {
        addChatMessage({ text: question, sender: 'user' });
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-end justify-center md:items-center bg-black/50"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: '0%' }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="w-full max-w-lg h-[80vh] md:h-[70vh] bg-white dark:bg-gray-800 rounded-t-2xl md:rounded-2xl flex flex-col overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <header className="p-4 border-b dark:border-gray-700 flex items-center gap-3">
                           <OmIcon className="w-8 h-8 text-orange-500" />
                           <div>
                                <h2 className="font-bold text-lg text-gray-800 dark:text-white">Spiritual Guide</h2>
                                <p className="text-sm text-green-500">● Online</p>
                           </div>
                        </header>
                        
                        <div className="flex-grow p-4 overflow-y-auto space-y-4">
                            <AnimatePresence initial={false}>
                                {chatHistory.map((msg, index) => (
                                    <motion.div
                                        key={msg.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3, delay: 0.1 }}
                                        className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-orange-500 text-white rounded-br-none' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-bl-none'}`}>
                                            <p>{msg.text}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="p-4 border-t dark:border-gray-700">
                             <div className="flex flex-wrap gap-2 mb-2">
                                {PREFILLED_QUESTIONS.map(q => (
                                    <button key={q} onClick={() => handlePrefilledQuestion(q)} className="px-3 py-1 text-sm bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 rounded-full hover:bg-orange-200 dark:hover:bg-orange-800/50">
                                        {q}
                                    </button>
                                ))}
                            </div>
                            <form onSubmit={handleSubmit} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask a question..."
                                    className="flex-grow p-3 bg-gray-100 dark:bg-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                                />
                                <motion.button
                                    type="submit"
                                    className="p-3 bg-orange-500 text-white rounded-full"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <SendIcon className="w-6 h-6"/>
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ChatbotModal;