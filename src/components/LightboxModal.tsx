import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  caption?: string;
  children: ReactNode;
}

export function LightboxModal({ isOpen, onClose, title, caption, children }: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[90vh] flex flex-col rounded-xl bg-[#111117] border border-white/[0.12] overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/[0.08]">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-semibold text-zinc-100 truncate">{title}</h3>
            {caption ? <p className="text-xs text-zinc-400 truncate mt-0.5">{caption}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#181820] text-zinc-200 hover:bg-[#22222D] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-auto p-4 sm:p-6 flex items-center justify-center bg-[#09090D]">
          <div className="w-full">{children}</div>
        </div>
      </div>
    </div>
  );
}
