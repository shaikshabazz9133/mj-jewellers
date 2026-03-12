'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

export interface Product {
  id: string;
  name: string;
  category: 'Ring' | 'Bangle' | 'Necklace' | 'Earrings' | 'Chain';
  image: string;
  goldWeight: number;
  price: number;
  discountAmount: number;
  discountPercentage: number;
  hallmark: boolean;
  description: string;
  stock: number;
  availability: 'Available' | 'Out of Stock';
  createdAt: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  type: 'free_gift' | 'flat_discount' | 'festival_special';
  discountValue: number;
  validUntil: string;
  category: string;
  active: boolean;
  createdAt: string;
}

export const SEED_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Royal Diamond Ring',
    category: 'Ring',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop',
    goldWeight: 5.2,
    price: 45000,
    discountAmount: 2000,
    discountPercentage: 0,
    hallmark: true,
    description: 'A stunning 22K gold diamond ring with intricate floral design, crafted by master artisans. Perfect for engagements and special occasions.',
    stock: 5,
    availability: 'Available',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Classic Gold Bangle Set',
    category: 'Bangle',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
    goldWeight: 12.5,
    price: 65000,
    discountAmount: 0,
    discountPercentage: 10,
    hallmark: true,
    description: 'Traditional 22K gold bangle set with beautiful filigree work and intricate carvings. A timeless piece handed down through generations.',
    stock: 8,
    availability: 'Available',
    createdAt: '2024-01-20',
  },
  {
    id: '3',
    name: 'Pearl Drop Necklace',
    category: 'Necklace',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
    goldWeight: 18.3,
    price: 95000,
    discountAmount: 5000,
    discountPercentage: 0,
    hallmark: true,
    description: 'Exquisite 22K gold necklace adorned with lustrous South Sea pearls. A masterpiece of craftsmanship worthy of royalty.',
    stock: 3,
    availability: 'Available',
    createdAt: '2024-02-01',
  },
  {
    id: '4',
    name: 'Diamond Stud Earrings',
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
    goldWeight: 3.8,
    price: 35000,
    discountAmount: 0,
    discountPercentage: 15,
    hallmark: true,
    description: 'Sparkling 18K gold earrings with certified diamond accents. Elegant and versatile for all occasions.',
    stock: 10,
    availability: 'Available',
    createdAt: '2024-02-10',
  },
  {
    id: '5',
    name: 'Gold Rope Chain',
    category: 'Chain',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=600&fit=crop',
    goldWeight: 8.5,
    price: 42000,
    discountAmount: 0,
    discountPercentage: 0,
    hallmark: true,
    description: 'A classic 22K gold rope chain with elegant twist design. Suitable for all occasions, a staple in every jewellery collection.',
    stock: 15,
    availability: 'Available',
    createdAt: '2024-02-15',
  },
  {
    id: '6',
    name: 'Antique Gold Ring',
    category: 'Ring',
    image: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&h=600&fit=crop',
    goldWeight: 6.1,
    price: 38000,
    discountAmount: 3000,
    discountPercentage: 0,
    hallmark: false,
    description: 'Vintage-inspired antique gold ring with hand-engraved floral motifs and temple design work.',
    stock: 0,
    availability: 'Out of Stock',
    createdAt: '2024-02-20',
  },
  {
    id: '7',
    name: 'Kundan Choker Set',
    category: 'Necklace',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=600&fit=crop',
    goldWeight: 22.0,
    price: 125000,
    discountAmount: 0,
    discountPercentage: 5,
    hallmark: true,
    description: 'Regal Kundan choker set with matching earrings in 22K gold with precious stone inlays. Perfect for bridal occasions.',
    stock: 2,
    availability: 'Available',
    createdAt: '2024-03-01',
  },
  {
    id: '8',
    name: 'Twisted Gold Earrings',
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&h=600&fit=crop',
    goldWeight: 4.2,
    price: 28000,
    discountAmount: 1500,
    discountPercentage: 0,
    hallmark: true,
    description: 'Contemporary twisted hoop earrings in 22K gold. A modern design with timeless appeal.',
    stock: 6,
    availability: 'Available',
    createdAt: '2024-03-05',
  },
];

export const SEED_OFFERS: Offer[] = [
  {
    id: '1',
    title: 'Diwali Special — Flat 10% Off',
    description: 'Celebrate Diwali with flat 10% discount on all gold jewellery. Limited time festival offer — shop now and make this festival golden!',
    type: 'flat_discount',
    discountValue: 10,
    validUntil: '2025-11-15',
    category: 'All',
    active: true,
    createdAt: '2024-10-01',
  },
  {
    id: '2',
    title: 'Buy Any Ring, Get a Free Gift',
    description: 'Purchase any gold ring from our collection and receive a complimentary premium gift box with jewellery care kit absolutely free.',
    type: 'free_gift',
    discountValue: 0,
    validUntil: '2025-12-31',
    category: 'Ring',
    active: true,
    createdAt: '2024-10-15',
  },
  {
    id: '3',
    title: 'Wedding Season Special — ₹5000 Off',
    description: 'Make your wedding unforgettable. Get ₹5000 off on all necklace sets and bangle collections this wedding season.',
    type: 'festival_special',
    discountValue: 5000,
    validUntil: '2025-12-15',
    category: 'Necklace',
    active: true,
    createdAt: '2024-11-01',
  },
];

interface StoreContextType {
  products: Product[];
  offers: Offer[];
  isLoaded: boolean;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProduct: (id: string) => Product | undefined;
  addOffer: (offer: Omit<Offer, 'id' | 'createdAt'>) => void;
  updateOffer: (id: string, offer: Partial<Offer>) => void;
  deleteOffer: (id: string) => void;
  getOffer: (id: string) => Offer | undefined;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem('mj-products');
      const storedOffers = localStorage.getItem('mj-offers');

      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      } else {
        setProducts(SEED_PRODUCTS);
        localStorage.setItem('mj-products', JSON.stringify(SEED_PRODUCTS));
      }

      if (storedOffers) {
        setOffers(JSON.parse(storedOffers));
      } else {
        setOffers(SEED_OFFERS);
        localStorage.setItem('mj-offers', JSON.stringify(SEED_OFFERS));
      }
    } catch {
      setProducts(SEED_PRODUCTS);
      setOffers(SEED_OFFERS);
    }
    setIsLoaded(true);
  }, []);

  const addProduct = useCallback((product: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setProducts(prev => {
      const updated = [...prev, newProduct];
      localStorage.setItem('mj-products', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateProduct = useCallback((id: string, product: Partial<Product>) => {
    setProducts(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, ...product } : p);
      localStorage.setItem('mj-products', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts(prev => {
      const updated = prev.filter(p => p.id !== id);
      localStorage.setItem('mj-products', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getProduct = useCallback((id: string) => products.find(p => p.id === id), [products]);

  const addOffer = useCallback((offer: Omit<Offer, 'id' | 'createdAt'>) => {
    const newOffer: Offer = {
      ...offer,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setOffers(prev => {
      const updated = [...prev, newOffer];
      localStorage.setItem('mj-offers', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateOffer = useCallback((id: string, offer: Partial<Offer>) => {
    setOffers(prev => {
      const updated = prev.map(o => o.id === id ? { ...o, ...offer } : o);
      localStorage.setItem('mj-offers', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteOffer = useCallback((id: string) => {
    setOffers(prev => {
      const updated = prev.filter(o => o.id !== id);
      localStorage.setItem('mj-offers', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getOffer = useCallback((id: string) => offers.find(o => o.id === id), [offers]);

  return (
    <StoreContext.Provider value={{
      products, offers, isLoaded,
      addProduct, updateProduct, deleteProduct, getProduct,
      addOffer, updateOffer, deleteOffer, getOffer,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}
