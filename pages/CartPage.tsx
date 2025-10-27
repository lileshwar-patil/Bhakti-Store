
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { CartIcon, TrashIcon } from '../components/icons/Icons';
import { useNavigation } from '../hooks/useNavigation';

const CartPage: React.FC = () => {
    const { cart, updateCartQuantity, removeFromCart, cartTotal, clearCart } = useAppContext();
    const { setCurrentPage } = useNavigation();

    const handleCheckout = () => {
        alert('Thank you for your order! (This is a demo)');
        clearCart();
        setCurrentPage('home');
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-center font-sanskrit text-orange-600 dark:text-orange-400 mb-8">Your Cart</h1>
            
            {cart.length === 0 ? (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center p-8 bg-white/50 dark:bg-gray-800/50 rounded-lg"
                >
                    <CartIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Looks like you haven't added anything yet. Explore our collection!</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentPage('products')}
                        className="px-6 py-2 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-orange-600 transition-colors"
                    >
                        Shop Now
                    </motion.button>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                        <AnimatePresence>
                            {cart.map(item => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 50, transition: { duration: 0.2 } }}
                                    className="flex items-center gap-4 p-4 bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-md"
                                >
                                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                                    <div className="flex-grow">
                                        <h3 className="font-bold">{item.name}</h3>
                                        <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-700">-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-700">+</button>
                                    </div>
                                    <motion.button 
                                      whileHover={{ scale: 1.1, color: 'rgb(239 68 68)' }}
                                      whileTap={{ scale: 0.9 }}
                                      onClick={() => removeFromCart(item.id)}
                                      className="text-gray-500 dark:text-gray-400"
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </motion.button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    <div className="md:col-span-1">
                        <motion.div
                          layout
                          className="p-6 bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-md space-y-4"
                        >
                            <h2 className="text-2xl font-bold">Summary</h2>
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>$5.00</span>
                            </div>
                            <hr className="border-gray-300 dark:border-gray-600"/>
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${(cartTotal + 5.00).toFixed(2)}</span>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleCheckout}
                                className="w-full mt-4 px-6 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-orange-600 transition-colors"
                            >
                                Proceed to Checkout
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
