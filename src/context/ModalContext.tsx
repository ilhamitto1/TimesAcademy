"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface ApplicationPrefill {
  country?: string;
  program?: string;
  university?: string;
  message?: string;
}

interface ModalContextValue {
  isOpen: boolean;
  openId: number;
  prefill: ApplicationPrefill;
  openModal: (prefill?: ApplicationPrefill) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [openId, setOpenId] = useState(0);
  const [prefill, setPrefill] = useState<ApplicationPrefill>({});

  const openModal = useCallback((data?: ApplicationPrefill) => {
    setPrefill(data ?? {});
    setOpenId((n) => n + 1);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ isOpen, openId, prefill, openModal, closeModal }),
    [isOpen, openId, prefill, openModal, closeModal]
  );

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}
