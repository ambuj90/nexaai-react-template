import { cn } from '../../lib/cn';

/** NexaAI mark + wordmark. Replace the SVG path to re-brand. */
export default function Logo({ className, withText = true }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-[#0E100F] ring-1 ring-inset ring-white/10">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path d="M9 23V9l14 14V9" fill="none" stroke="rgb(var(--accent))" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {withText && (
        <span className="text-[17px] font-semibold tracking-tight">
          Nexa<span className="text-muted">AI</span>
        </span>
      )}
    </span>
  );
}
