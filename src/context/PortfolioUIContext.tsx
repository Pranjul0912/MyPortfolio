import { createContext, useContext, type ReactNode } from 'react';

interface PortfolioUIContextValue {
  openResume: () => void;
  openPalette: () => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue | null>(null);

export function PortfolioUIProvider({
  value,
  children,
}: {
  value: PortfolioUIContextValue;
  children: ReactNode;
}) {
  return <PortfolioUIContext.Provider value={value}>{children}</PortfolioUIContext.Provider>;
}

export function usePortfolioUI(): PortfolioUIContextValue {
  const ctx = useContext(PortfolioUIContext);
  if (!ctx) {
    throw new Error('usePortfolioUI must be used inside Layout');
  }
  return ctx;
}
