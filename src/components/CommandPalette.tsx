import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Check, CornerDownLeft, Search, X } from 'lucide-react';
import { profile } from '../data/profile';
import { searchPortfolioItems, type SearchPaletteItem } from '../lib/search';
import { copyTextToClipboard } from '../lib/clipboard';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export function CommandPalette({ isOpen, onClose, onOpenResume }: CommandPaletteProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const results = useMemo(() => searchPortfolioItems(query), [query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setCopiedNotice(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeItem = async (item: SearchPaletteItem) => {
    if (item.action === 'open-resume') {
      onClose();
      onOpenResume();
      return;
    }

    if (item.action === 'copy-email') {
      const copied = await copyTextToClipboard(profile.email);
      if (copied) {
        setCopiedNotice(true);
        window.setTimeout(() => {
          setCopiedNotice(false);
          onClose();
        }, 700);
      } else {
        window.location.href = `mailto:${profile.email}`;
        onClose();
      }
      return;
    }

    if (item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }

    if (item.to) {
      navigate(item.to);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search across portfolio"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-sm px-4 pt-16 sm:pt-24 print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111117] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            onClose();
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((prev) =>
              results.length ? (prev - 1 + results.length) % results.length : 0,
            );
          } else if (e.key === 'Enter' && results[selectedIndex]) {
            e.preventDefault();
            void executeItem(results[selectedIndex]);
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
          <Search className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search pages, projects, skills, or actions
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, skill (e.g. Kotlin), or Resume..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/[0.08] text-zinc-400 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-xs text-zinc-400">
              No matching pages, projects, or skills found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul role="listbox" aria-label="Search results" className="space-y-1">
              {results.map((item, index) => {
                const active = index === selectedIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={() => void executeItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                        active ? 'bg-[#1D2436] text-white' : 'text-zinc-300 hover:bg-[#181822]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-[#60A5FA] shrink-0">
                            {item.group}
                          </span>
                          <span className="text-sm font-medium truncate">{item.title}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-400 truncate">{item.subtitle}</p>
                      </div>

                      {item.action === 'copy-email' && copiedNotice ? (
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-400 shrink-0">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </span>
                      ) : item.externalUrl ? (
                        <ArrowUpRight className="h-4 w-4 text-zinc-500 shrink-0" aria-hidden="true" />
                      ) : (
                        <CornerDownLeft className="h-3.5 w-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0B0B10] px-4 py-2 text-[11px] text-zinc-500">
          <span>Use Up/Down arrows and Enter to navigate</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
