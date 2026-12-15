import { useEffect, useRef } from 'react';
import { Search } from 'lucide-react';

/**
 * Instant-open command palette (zero open/close animation per Emil design-eng guidelines).
 */
export function CommandPalette({ isOpen, query, items, onQueryChange, onClose }) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] text-[var(--text)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-[var(--text-subtle)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search projects, sections, or actions..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-subtle)]"
          />
          <kbd className="px-2 py-0.5 text-[11px] font-mono rounded border border-[var(--border)] text-[var(--text-subtle)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--text-subtle)]">No matching commands.</p>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.action();
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm hover:bg-[var(--surface-2)] transition-colors"
              >
                <span className="font-medium">{item.label}</span>
                <span className="text-xs font-mono text-[var(--text-subtle)]">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
