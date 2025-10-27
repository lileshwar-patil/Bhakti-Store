
import React from 'react';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import AccountPage from './pages/AccountPage';
import { useTheme } from './hooks/useTheme';
import { useNavigation } from './hooks/useNavigation';
import { AnimatePresence } from 'framer-motion';
import AnimatedPage from './components/AnimatedPage';

const pages: { [key: string]: React.ComponentType } = {
  home: HomePage,
  products: ProductsPage,
  cart: CartPage,
  account: AccountPage,
};

const AppContent: React.FC = () => {
    const { currentPage } = useNavigation();
    const CurrentPageComponent = pages[currentPage];

    return (
        <Layout>
            <AnimatePresence mode="wait">
                <AnimatedPage key={currentPage}>
                    {CurrentPageComponent && <CurrentPageComponent />}
                </AnimatedPage>
            </AnimatePresence>
        </Layout>
    );
};

const App: React.FC = () => {
    const { theme } = useTheme();

    React.useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(theme === 'dark' ? 'light' : 'dark');
        root.classList.add(theme);
    }, [theme]);
    
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
};

export default App;
