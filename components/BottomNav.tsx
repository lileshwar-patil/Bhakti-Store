
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigation } from '../hooks/useNavigation';
import { useAppContext } from '../context/AppContext';
import { HomeIcon, ProductsIcon, CartIcon, UserIcon } from './icons/Icons';
import type { Page } from '../types';

const navItems: { page: Page; label: string; icon: React.FC<{ className?: string }> }[] = [
  { page: 'home', label: 'Home', icon: HomeIcon },
  { page: 'products', label: 'Products', icon: ProductsIcon },
  { page: 'cart', label: 'Cart', icon: CartIcon },
  { page: 'account', label: 'Account', icon: UserIcon },
];

export const BottomNav: React.FC = () => {
    const { currentPage, setCurrentPage } = useNavigation();
    const { cart } = useAppContext();

    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700"
        >
            <div className="flex justify-around items-center h-16">
                {navItems.map(({ page, label, icon: Icon }) => (
                    <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`relative flex flex-col items-center justify-center w-full h-full text-xs transition-colors ${currentPage === page ? 'text-orange-500' : 'text-gray-500 dark:text-gray-400'}`}
                    >
                        <div className="relative">
                            <Icon className="w-6 h-6 mb-1" />
                            {page === 'cart' && cart.length > 0 && (
                                <motion.span 
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-2 w-4 h-4 text-xs font-bold text-white bg-red-500 rounded-full flex items-center justify-center">
                                    {cart.reduce((acc, item) => acc + item.quantity, 0)}
                                </motion.span>
                            )}
                        </div>
                        <span>{label}</span>
                        {currentPage === page && (
                            <motion.div
                                className="absolute bottom-0 w-8 h-1 bg-orange-500 rounded-t-full"
                                layoutId="bottom-nav-indicator"
                            />
                        )}
                    </button>
                ))}
            </div>
        </motion.div>
    );
};
