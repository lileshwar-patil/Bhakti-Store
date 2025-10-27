
import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { useNavigation } from '../hooks/useNavigation';
import { SunIcon, MoonIcon, OmIcon } from './icons/Icons';
import type { Page } from '../types';

const navItems: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'products', label: 'Products' },
    { page: 'cart', label: 'Cart' },
    { page: 'account', label: 'Account' },
];

export const Header: React.FC = () => {
    const { theme, setTheme } = useAppContext();
    const { currentPage, setCurrentPage } = useNavigation();

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg shadow-md"
        >
            <div className="container mx-auto px-4 flex justify-between items-center h-16">
                <div 
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => setCurrentPage('home')}
                >
                    <OmIcon className="w-8 h-8 text-orange-500" />
                    <h1 className="text-2xl font-bold font-sanskrit text-orange-600 dark:text-orange-400">Bhakti Store</h1>
                </div>
                <nav className="hidden md:flex items-center gap-6">
                    {navItems.map(item => (
                        <button
                            key={item.page}
                            onClick={() => setCurrentPage(item.page)}
                            className="relative text-lg font-medium text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                        >
                            {item.label}
                            {currentPage === item.page && (
                                <motion.div
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-500"
                                    layoutId="underline"
                                />
                            )}
                        </button>
                    ))}
                </nav>
                <div className="flex items-center gap-4">
                     <motion.button
                        onClick={toggleTheme}
                        className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
                    </motion.button>
                </div>
            </div>
        </motion.header>
    );
};
