
import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import type { Product } from '../types';
import { CartIcon } from './icons/Icons';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useAppContext();

    return (
        <motion.div
            className="bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-lg overflow-hidden h-full flex flex-col"
            whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
            layout
        >
            <div className="w-full h-48 overflow-hidden">
                <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">{product.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex-grow">{product.description}</p>
                <div className="flex justify-between items-center mt-4">
                    <span className="text-xl font-bold text-orange-600 dark:text-orange-400">${product.price.toFixed(2)}</span>
                    <motion.button
                        onClick={() => addToCart(product)}
                        className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9, rotate: -15 }}
                    >
                        <CartIcon className="w-5 h-5" />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
