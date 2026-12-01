import { cn } from '../../lib/cn';

const tones = {
  neutral: 'border-line bg-surface text-muted',
  accent: 'border-accent-ink/25 bg-accent/15 text-accent-ink',
  blue: 'border-signal-blue/25 bg-signal-blue/10 text-signal-blue',
  amber: 'border-signal-amber/25 bg-signal-amber/10 text-signal-amber',
  rose: 'border-signal-rose/25 bg-signal-rose/10 text-signal-rose',
};

/** Small pill label. tone: neutral | accent | blue | amber | rose */
export default function Badge({ tone = 'neutral', dot = false, className, children }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-medium', tones[tone], className)}>
      {dot && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
