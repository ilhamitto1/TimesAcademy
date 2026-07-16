"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { University } from "@/types";

interface ComparisonContextValue {
  items: University[];
  add: (university: University) => void;
  remove: (slug: string) => void;
  clear: () => void;
  has: (slug: string) => boolean;
  isFull: boolean;
}

const ComparisonContext = createContext<ComparisonContextValue | null>(null);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<University[]>([]);

  const add = useCallback((university: University) => {
    setItems((prev) => {
      if (prev.find((u) => u.slug === university.slug)) return prev;
      if (prev.length >= 3) return prev;
      return [...prev, university];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((u) => u.slug !== slug));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const has = useCallback(
    (slug: string) => items.some((u) => u.slug === slug),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      add,
      remove,
      clear,
      has,
      isFull: items.length >= 3,
    }),
    [items, add, remove, clear, has]
  );

  return (
    <ComparisonContext.Provider value={value}>
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const ctx = useContext(ComparisonContext);
  if (!ctx) throw new Error("useComparison must be used within ComparisonProvider");
  return ctx;
}
