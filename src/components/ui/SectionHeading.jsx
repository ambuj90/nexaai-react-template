import { cn } from '../../lib/cn';
import Reveal from './Reveal';

/**
 * Eyebrow + headline (with optional serif-italic accent) + intro.
 *   <SectionHeading eyebrow="Pricing" title="Simple pricing that" accent="scales." />
 */
export default function SectionHeading({ eyebrow, title, accent, after, intro, align = 'left', size = 'lg', className, children }) {
  const center = align === 'center';
  return (
    <Reveal className={cn('max-w-2xl', center && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className={cn('mb-4 flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[.16em] text-muted', center && 'justify-center')}>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[2px] bg-accent-ink" />
          {eyebrow}
        </p>
      )}
      <h2 className={size === 'lg' ? 'text-display-lg' : 'text-display-md'}>
        {title}
        {accent && (
          <>
            {' '}
            <em className="serif">{accent}</em>
          </>
        )}
        {after && <> {after}</>}
      </h2>
      {intro && <p className={cn('mt-5 text-[17px] leading-relaxed text-muted', center && 'mx-auto max-w-xl')}>{intro}</p>}
      {children}
    </Reveal>
  );
}
