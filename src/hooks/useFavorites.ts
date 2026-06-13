"use client";

import { useCallback, useEffect, useState } from "react";
import type { Quote } from "@/types/quote";

const STORAGE_KEY = "spark-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Quote[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setFavorites(JSON.parse(stored));
    } catch {
      // ignore corrupt storage
    }
    setLoaded(true);
  }, []);

  const persist = useCallback((next: Quote[]) => {
    setFavorites(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.some((q) => q.id === id),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (quote: Quote) => {
      if (isFavorite(quote.id)) {
        persist(favorites.filter((q) => q.id !== quote.id));
      } else {
        persist([quote, ...favorites]);
      }
    },
    [favorites, isFavorite, persist]
  );

  return { favorites, loaded, isFavorite, toggleFavorite };
}
