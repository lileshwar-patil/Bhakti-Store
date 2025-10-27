
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DUMMY_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

const categories = ['All', ...Array.from(new Set(DUMMY_PRODUCTS.map(p => p.category)))];

const ProductsPage: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProducts = selectedCategory === 'All'
        ? DUMMY_PRODUCTS
        : DUMMY_PRODUCTS.filter(p => p.category === selectedCategory);

    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-bold text-center font-sanskrit text-orange-600 dark:text-orange-400">Our Collection</h1>
            
            <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-8">
                {categories.map(category => (
                    <motion.button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-full text-sm md:text-base font-semibold transition-colors ${selectedCategory === category ? 'bg-orange-500 text-white' : 'bg-white/50 dark:bg-gray-700/50 hover:bg-orange-100 dark:hover:bg-gray-600'}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {category}
                    </motion.button>
                ))}
            </div>

            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                <AnimatePresence>
                    {filteredProducts.map(product => (
                        <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.3 }}
                        >
                           <ProductCard product={product} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default ProductsPage;
