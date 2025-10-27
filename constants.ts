
import type { Product, User, ChatMessage } from './types';

export const DUMMY_PRODUCTS: Product[] = [
  { id: 1, name: 'Meditative Singing Bowl', description: 'Hand-hammered Himalayan bowl for deep meditation and sound healing.', price: 75.00, image: 'https://picsum.photos/seed/bowl/400/400', category: 'Meditation' },
  { id: 2, name: 'Organic Tulsi Tea', description: 'A calming and rejuvenating blend of sacred basil leaves.', price: 15.50, image: 'https://picsum.photos/seed/tea/400/400', category: 'Wellness' },
  { id: 3, name: 'Hand-carved Ganesha Statue', description: 'Exquisite wooden statue of Lord Ganesha, remover of obstacles.', price: 120.00, image: 'https://picsum.photos/seed/ganesha/400/400', category: 'Deities' },
  { id: 4, name: 'Sandalwood Incense Sticks', description: 'Pure, aromatic incense to purify your space and mind.', price: 12.00, image: 'https://picsum.photos/seed/incense/400/400', category: 'Aromatherapy' },
  { id: 5, name: 'Bhagavad Gita - Modern Commentary', description: 'An accessible and insightful translation of the timeless scripture.', price: 25.00, image: 'https://picsum.photos/seed/book/400/400', category: 'Books' },
  { id: 6, name: 'Natural Jute Yoga Mat', description: 'Eco-friendly, non-slip yoga mat for a grounded practice.', price: 60.00, image: 'https://picsum.photos/seed/mat/400/400', category: 'Yoga' },
  { id: 7, name: 'Rudraksha Mala Beads', description: 'Authentic 108-bead mala for mantra chanting and spiritual focus.', price: 45.00, image: 'https://picsum.photos/seed/mala/400/400', category: 'Meditation' },
  { id: 8, name: 'Ayurvedic Herbal Oil', description: 'A balancing and nourishing massage oil based on ancient recipes.', price: 30.00, image: 'https://picsum.photos/seed/oil/400/400', category: 'Wellness' },
];

export const DUMMY_USER: User = {
  name: 'Anjali Sharma',
  email: 'anjali.sharma@example.com',
  role: 'user',
  addresses: [
    { id: 1, street: '123 Dharma Lane', city: 'Varanasi', zip: '221001', isDefault: true },
    { id: 2, street: '456 Bhakti Marg', city: 'Rishikesh', zip: '249201', isDefault: false },
  ],
  pastOrders: [
    { id: 'ORD-2023-001', date: '2023-10-15', items: [ { ...DUMMY_PRODUCTS[0], quantity: 1 }, { ...DUMMY_PRODUCTS[3], quantity: 2 } ], total: 99.00, status: 'Delivered' },
    { id: 'ORD-2023-002', date: '2023-11-01', items: [ { ...DUMMY_PRODUCTS[4], quantity: 1 } ], total: 25.00, status: 'Delivered' },
    { id: 'ORD-2023-003', date: '2023-11-20', items: [ { ...DUMMY_PRODUCTS[5], quantity: 1 }, { ...DUMMY_PRODUCTS[1], quantity: 1 } ], total: 75.50, status: 'Processing' },
  ]
};

export const DUMMY_CHAT_MESSAGES: ChatMessage[] = [
    { id: 1, text: "Namaste! How can I assist your spiritual journey today?", sender: "bot", timestamp: Date.now() - 20000 },
    { id: 2, text: "What are the benefits of a singing bowl?", sender: "user", timestamp: Date.now() - 10000 },
];

export const PREFILLED_QUESTIONS = [
    "Tell me about Tulsi tea.",
    "What is a Rudraksha Mala?",
    "How do I track my order?",
    "Recommend a book for a beginner."
];

export const BOT_RESPONSES: { [key: string]: string } = {
    "Tell me about Tulsi tea.": "Tulsi, or Holy Basil, is a sacred herb in Ayurveda. Our Organic Tulsi Tea helps reduce stress, improve immunity, and promote a sense of calm and well-being. It's a wonderful companion for your daily meditation practice.",
    "What is a Rudraksha Mala?": "A Rudraksha Mala is a string of 108 beads traditionally used for prayer and mantra chanting (japa). Each bead is a seed from the Rudraksha tree, believed to possess spiritual and healing properties, offering protection and peace to the wearer.",
    "How do I track my order?": "You can view your past and current orders in the 'Account' section. For live tracking, please refer to the tracking number sent to your registered email address once the order is shipped.",
    "Recommend a book for a beginner.": "Our 'Bhagavad Gita - Modern Commentary' is an excellent choice. It simplifies the profound wisdom of the scripture, making it accessible and relevant to modern life, providing a strong foundation for your spiritual studies.",
    "default": "That's a wonderful question. While I am a humble guide, the deepest answers lie within. Consider meditating on this. If you need help with store-related questions, feel free to ask!"
};
