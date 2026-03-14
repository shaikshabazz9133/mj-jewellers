"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Product, Offer, SEED_PRODUCTS, SEED_OFFERS } from "./data";

export interface GoldRate {
  k18: number;
  k22: number;
  k24: number;
  updatedAt: string;
}

const DEFAULT_GOLD_RATE: GoldRate = {
  k18: 11963,
  k22: 14622,
  k24: 15950,
  updatedAt: "",
};

interface StoreContextType {
  products: Product[];
  offers: Offer[];
  goldRate: GoldRate;
  isLoaded: boolean;
}

const StoreContext = createContext<StoreContextType>({
  products: SEED_PRODUCTS,
  offers: SEED_OFFERS,
  goldRate: DEFAULT_GOLD_RATE,
  isLoaded: false,
});

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [offers, setOffers] = useState<Offer[]>(SEED_OFFERS);
  const [goldRate, setGoldRate] = useState<GoldRate>(DEFAULT_GOLD_RATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Attempt to load data that was set by the admin panel (same origin only)
    try {
      const storedProducts = localStorage.getItem("mj-products");
      const storedOffers = localStorage.getItem("mj-offers");
      const storedGoldRate = localStorage.getItem("mj-gold-rate");
      if (storedProducts) setProducts(JSON.parse(storedProducts));
      if (storedOffers) setOffers(JSON.parse(storedOffers));
      if (storedGoldRate) {
        const parsed = JSON.parse(storedGoldRate);
        // Migrate old format { ratePerGram } → new format { k18, k22, k24 }
        if (parsed?.k18 && parsed?.k22 && parsed?.k24) {
          setGoldRate(parsed);
        }
        // else keep DEFAULT_GOLD_RATE
      }
    } catch {
      // Fall back to seed data
    }
    setIsLoaded(true);
  }, []);

  return (
    <StoreContext.Provider value={{ products, offers, goldRate, isLoaded }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
