
import React, { useState } from 'react';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import ChatbotFAB from './ChatbotFAB';
import ChatbotModal from './ChatbotModal';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isChatOpen, setIsChatOpen] = useState(false);

    return (
        <div className="relative min-h-screen font-sans text-gray-800 bg-gray-50 dark:bg-gray-900 dark:text-gray-200 transition-colors duration-500">
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-orange-100 via-amber-50 to-white dark:from-gray-800 dark:via-slate-900 dark:to-black bg-[length:200%_200%] animate-gradient-pan" />
            
            <div className="relative z-10 flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow pt-16 pb-20 md:pb-0">
                    <div className="container mx-auto px-4 py-8">
                        {children}
                    </div>
                </main>
                <BottomNav />
                <ChatbotFAB onClick={() => setIsChatOpen(true)} />
                <ChatbotModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
            </div>
        </div>
    );
};
