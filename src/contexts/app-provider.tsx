'use client';
import { AppContextProvider } from './app-context';

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <AppContextProvider>
      {children}
    </AppContextProvider>
  );
}
