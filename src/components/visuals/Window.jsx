import { cn } from '../../lib/cn';

/** App-window chrome used to frame product mockups. */
export default function Window({ title, right, className, bodyClassName, children }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-line bg-surface shadow-lift', className)}>
      <div className="flex h-10 items-center gap-3 border-b border-line bg-surface-2/60 px-4">
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
        </div>
        <p className="truncate font-mono text-[11.5px] text-subtle">{title}</p>
        {right && <div className="ml-auto flex items-center gap-2">{right}</div>}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
