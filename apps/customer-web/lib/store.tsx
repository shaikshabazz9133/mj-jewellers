'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Offer, SEED_PRODUCTS, SEED_OFFERS } from './data';

interface StoreContextType {
  products: Product[];
  offers: Offer[];
  isLoaded: boolean;
}

const StoreContext = createContext<StoreContextType>({
  products: SEED_PRODUCTS,
  offers: SEED_OFFERS,
  isLoaded: false,
});

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [offers, setOffers] = useState<Offer[]>(SEED_OFFERS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Attempt to load data that was set by the admin panel (same origin only)
    try {
      const storedProducts = localStorage.getItem('mj-products');
      const storedOffers = localStorage.getItem('mj-offers');
      if (storedProducts) setProducts(JSON.parse(storedProducts));
      if (storedOffers) setOffers(JSON.parse(storedOffers));
    } catch {
      // Fall back to seed data
    }
    setIsLoaded(true);
  }, []);

  return (
    <StoreContext.Provider value={{ products, offers, isLoaded }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
