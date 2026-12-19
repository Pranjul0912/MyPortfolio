import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ResumeModal } from './ResumeModal';
import { CommandPalette } from './CommandPalette';
import { PortfolioUIProvider } from '../context/PortfolioUIContext';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openResume = useCallback(() => setResumeOpen(true), []);
  const openPalette = useCallback(() => setPaletteOpen(true), []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <PortfolioUIProvider value={{ openResume, openPalette }}>
      <div className="flex min-h-screen flex-col bg-[#09090D] text-[#F4F4F6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white print:hidden"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 print:hidden">
          {children}
        </main>
        <Footer />
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenResume={openResume}
        />
      </div>
    </PortfolioUIProvider>
  );
}

