
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Address {
  id: number;
  street: string;
  city: string;
  zip: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Delivered' | 'Processing' | 'Cancelled';
}

export interface User {
  name: string;
  email: string;
  role: 'user' | 'admin';
  addresses: Address[];
  pastOrders: Order[];
}

export interface ChatMessage {
    id: number;
    text: string;
    sender: 'user' | 'bot';
    timestamp: number;
}

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'hi';
export type Page = 'home' | 'products' | 'cart' | 'account';
