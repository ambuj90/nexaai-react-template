import { cn } from '../../lib/cn';

/** Seamless horizontal marquee. Pauses on hover. */
export default function Marquee({ children, className, speed = '40s' }) {
  return (
    <div className={cn('group mask-edges flex overflow-hidden', className)}>
      {[0, 1].map((k) => (
        <div
          key={k}
          aria-hidden={k === 1 || undefined}
          className="flex shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]"
          style={{ animationDuration: speed }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
