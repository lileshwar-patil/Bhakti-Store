
import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { useNavigation } from '../hooks/useNavigation';

const HomePage: React.FC = () => {
    const { setCurrentPage } = useNavigation();
    const featuredProducts = DUMMY_PRODUCTS.slice(0, 4);

    return (
        <div className="space-y-12">
            <motion.section 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="text-center p-8 rounded-lg bg-white/50 dark:bg-black/20 shadow-lg"
            >
                <h1 className="text-4xl md:text-6xl font-bold font-sanskrit text-orange-600 dark:text-orange-400 mb-4">
                    Welcome to Bhakti Store
                </h1>
                <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
                    Discover authentic items to support your spiritual journey. Hand-selected for quality and positive energy.
                </p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage('products')}
                    className="mt-8 px-8 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-orange-600 transition-colors animate-pulse-glow"
                >
                    Explore Products
                </motion.button>
            </motion.section>

            <section>
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">Featured Items</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
