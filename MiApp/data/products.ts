import { Product } from '../contexts/CartContext';

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    price: 999,
    image: 'https://via.placeholder.com/300x300/007AFF/FFFFFF?text=iPhone+15+Pro',
    description: 'El último iPhone con chip A17 Pro y cámara de 48MP',
    category: 'Electrónicos'
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24',
    price: 899,
    image: 'https://via.placeholder.com/300x300/1BA1E2/FFFFFF?text=Galaxy+S24',
    description: 'Smartphone Android con pantalla Dynamic AMOLED 2X',
    category: 'Electrónicos'
  },
  {
    id: '3',
    name: 'MacBook Air M3',
    price: 1299,
    image: 'https://via.placeholder.com/300x300/FF6B6B/FFFFFF?text=MacBook+Air',
    description: 'Laptop ultradelgada con chip M3 de Apple',
    category: 'Computadoras'
  },
  {
    id: '4',
    name: 'AirPods Pro',
    price: 249,
    image: 'https://via.placeholder.com/300x300/4ECDC4/FFFFFF?text=AirPods+Pro',
    description: 'Audífonos inalámbricos con cancelación de ruido',
    category: 'Audio'
  },
  {
    id: '5',
    name: 'iPad Pro 12.9"',
    price: 1099,
    image: 'https://via.placeholder.com/300x300/45B7D1/FFFFFF?text=iPad+Pro',
    description: 'Tablet profesional con pantalla Liquid Retina XDR',
    category: 'Tablets'
  },
  {
    id: '6',
    name: 'Apple Watch Series 9',
    price: 399,
    image: 'https://via.placeholder.com/300x300/F39C12/FFFFFF?text=Apple+Watch',
    description: 'Smartwatch con GPS y monitoreo de salud avanzado',
    category: 'Wearables'
  },
  {
    id: '7',
    name: 'Sony WH-1000XM5',
    price: 399,
    image: 'https://via.placeholder.com/300x300/9B59B6/FFFFFF?text=Sony+WH1000XM5',
    description: 'Audífonos over-ear con la mejor cancelación de ruido',
    category: 'Audio'
  },
  {
    id: '8',
    name: 'Nintendo Switch OLED',
    price: 349,
    image: 'https://via.placeholder.com/300x300/E74C3C/FFFFFF?text=Switch+OLED',
    description: 'Consola híbrida con pantalla OLED de 7 pulgadas',
    category: 'Gaming'
  },
  {
    id: '9',
    name: 'Tesla Model 3 Charger',
    price: 199,
    image: 'https://via.placeholder.com/300x300/2ECC71/FFFFFF?text=Tesla+Charger',
    description: 'Cargador doméstico para vehículos Tesla',
    category: 'Automotriz'
  },
  {
    id: '10',
    name: 'Dyson V15 Detect',
    price: 749,
    image: 'https://via.placeholder.com/300x300/34495E/FFFFFF?text=Dyson+V15',
    description: 'Aspiradora inalámbrica con tecnología láser',
    category: 'Hogar'
  }
];

export const categories = [
  'Todos',
  'Electrónicos',
  'Computadoras',
  'Audio',
  'Tablets',
  'Wearables',
  'Gaming',
  'Automotriz',
  'Hogar'
];