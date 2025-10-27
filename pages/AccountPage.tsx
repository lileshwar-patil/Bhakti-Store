
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { DUMMY_USER } from '../constants';
import type { Order, Address } from '../types';
import { SunIcon, MoonIcon } from '../components/icons/Icons';

const AccountPage: React.FC = () => {
    const { user, login, logout, theme, setTheme, language, setLanguage } = useAppContext();
    const [activeTab, setActiveTab] = useState('profile');
    
    const renderLogin = () => (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-8 bg-white/50 dark:bg-gray-800/50 rounded-lg max-w-md mx-auto"
        >
            <h2 className="text-2xl font-bold mb-4">Login to Your Account</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Access your orders, addresses, and more.</p>
            <div className="flex flex-col gap-4">
                <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => login()}
                    className="w-full px-6 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-orange-600 transition-colors"
                >
                    Login as User
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => login(true)}
                    className="w-full px-6 py-3 bg-indigo-500 text-white font-bold rounded-full shadow-lg hover:bg-indigo-600 transition-colors"
                >
                    Login as Admin
                </motion.button>
            </div>
        </motion.div>
    );

    const renderAccountDetails = () => (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold">Welcome, {user?.name}</h1>
                    <p className="text-gray-500">{user?.email}</p>
                    {user?.role === 'admin' && <span className="mt-2 inline-block px-3 py-1 text-sm font-semibold text-white bg-indigo-500 rounded-full">Admin</span>}
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={logout}
                    className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg shadow"
                >
                    Logout
                </motion.button>
            </div>

            <div className="border-b border-gray-300 dark:border-gray-600">
                <nav className="flex space-x-8">
                    {['Profile', 'Orders', 'Settings'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab.toLowerCase())}
                            className={`py-4 px-1 text-lg font-medium relative ${activeTab === tab.toLowerCase() ? 'text-orange-500' : 'text-gray-500 hover:text-orange-400'}`}
                        >
                            {tab}
                            {activeTab === tab.toLowerCase() && <motion.div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" layoutId="account-tab" />}
                        </button>
                    ))}
                </nav>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {activeTab === 'profile' && <ProfileTab />}
                    {activeTab === 'orders' && <OrdersTab orders={user?.pastOrders || []} />}
                    {activeTab === 'settings' && <SettingsTab />}
                </motion.div>
            </AnimatePresence>
        </div>
    );
    
    const ProfileTab = () => (
        <div className="bg-white/50 dark:bg-gray-800/50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Addresses</h3>
            <div className="space-y-4">
                {user?.addresses.map(addr => (
                    <div key={addr.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <p className="font-semibold">{addr.street}, {addr.city}, {addr.zip} {addr.isDefault && <span className="text-xs ml-2 text-green-600">(Default)</span>}</p>
                    </div>
                ))}
            </div>
        </div>
    );
    
    const OrdersTab: React.FC<{orders: Order[]}> = ({ orders }) => (
         <div className="bg-white/50 dark:bg-gray-800/50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Past Orders</h3>
            <div className="space-y-4">
                {orders.map(order => (
                    <div key={order.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex justify-between items-center">
                            <div>
                               <p className="font-bold text-lg">{order.id}</p>
                                <p className="text-sm text-gray-500">Date: {order.date} | Total: ${order.total.toFixed(2)}</p>
                            </div>
                            <span className={`px-3 py-1 text-sm rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{order.status}</span>
                        </div>
                         <div className="mt-2">
                             {order.items.map(item => <p key={item.id} className="text-sm">- {item.name} (x{item.quantity})</p>)}
                         </div>
                    </div>
                ))}
            </div>
        </div>
    );
    
    const SettingsTab = () => {
        const { theme, setTheme, language, setLanguage } = useAppContext();
        
        return (
            <div className="bg-white/50 dark:bg-gray-800/50 p-6 rounded-lg space-y-6">
                <div>
                    <h3 className="text-xl font-bold mb-2">Theme</h3>
                    <div className="flex items-center gap-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 w-min">
                        <motion.button onClick={() => setTheme('light')} className={`p-2 rounded-full ${theme === 'light' ? 'bg-white shadow' : ''}`}><SunIcon/></motion.button>
                        <motion.button onClick={() => setTheme('dark')} className={`p-2 rounded-full ${theme === 'dark' ? 'bg-gray-800 shadow' : ''}`}><MoonIcon className="text-white"/></motion.button>
                    </div>
                </div>
                 <div>
                    <h3 className="text-xl font-bold mb-2">Language</h3>
                    <div className="flex items-center gap-4">
                        <button onClick={() => setLanguage('en')} className={`px-4 py-2 rounded-lg font-semibold ${language === 'en' ? 'bg-orange-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>English</button>
                        <button onClick={() => setLanguage('hi')} className={`px-4 py-2 rounded-lg font-semibold ${language === 'hi' ? 'bg-orange-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>हिन्दी</button>
                    </div>
                </div>
            </div>
        )
    };

    return user ? renderAccountDetails() : renderLogin();
};

export default AccountPage;
