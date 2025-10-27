
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import type { Theme, Language, User, CartItem, Product, ChatMessage, Page } from '../types';
import { DUMMY_USER, DUMMY_CHAT_MESSAGES, BOT_RESPONSES } from '../constants';

interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  user: User | null;
  login: (asAdmin?: boolean) => void;
  logout: () => void;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  cartTotal: number;
  chatHistory: ChatMessage[];
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearCart: () => void;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('en');
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(DUMMY_CHAT_MESSAGES);
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    document.documentElement.className = newTheme;
  };

  const login = (asAdmin = false) => {
    setUser({ ...DUMMY_USER, role: asAdmin ? 'admin' : 'user' });
  };

  const logout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  const clearCart = () => {
      setCart([]);
  }

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const addChatMessage = useCallback((message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newUserMessage: ChatMessage = {
      ...message,
      id: Date.now(),
      timestamp: Date.now()
    };
    setChatHistory(prev => [...prev, newUserMessage]);

    if (message.sender === 'user') {
      setTimeout(() => {
        const botResponseText = BOT_RESPONSES[message.text] || BOT_RESPONSES["default"];
        const newBotMessage: ChatMessage = {
          id: Date.now() + 1,
          text: botResponseText,
          sender: 'bot',
          timestamp: Date.now() + 1
        };
        setChatHistory(prev => [...prev, newBotMessage]);
      }, 1500);
    }
  }, []);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const value = {
    theme,
    setTheme,
    language,
    setLanguage,
    user,
    login,
    logout,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    cartTotal,
    chatHistory,
    addChatMessage,
    clearCart,
    currentPage,
    setCurrentPage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
