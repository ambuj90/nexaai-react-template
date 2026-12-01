import { useId, useRef } from 'react';
import { cn } from '../../lib/cn';

/**
 * Accessible segmented tab list (WAI-ARIA tabs pattern, arrow-key navigation).
 * Controlled: pass `value` and `onChange`. Render panels yourself with
 * `id={`${idBase}-panel-${tab.id}`}` if you need aria-controls — or just use
 * <TabPanel> below.
 */
export function TabList({ tabs, value, onChange, label, className, size = 'md' }) {
  const refs = useRef([]);
  const idBase = useId();

  const onKeyDown = (e, i) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className={cn('inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1', className)}>
      {tabs.map((t, i) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => (refs.current[i] = el)}
            role="tab"
            type="button"
            id={`${idBase}-tab-${t.id}`}
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              'shrink-0 whitespace-nowrap rounded-full font-medium transition-colors duration-200',
              size === 'sm' ? 'px-3 py-1 text-[12.5px]' : 'px-4 py-1.5 text-[13.5px]',
              active ? 'bg-fg text-bg' : 'text-muted hover:text-fg',
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

/** Fades content when `id` changes. */
export function TabPanel({ id, className, children }) {
  return (
    <div role="tabpanel" key={id} className={cn('animate-[fadeIn_.4s_ease-out]', className)}>
      {children}
    </div>
  );
}
