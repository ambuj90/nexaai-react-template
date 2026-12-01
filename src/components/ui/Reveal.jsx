import useInView from '../../hooks/useInView';
import { cn } from '../../lib/cn';

/**
 * Fades and lifts children in when scrolled into view.
 *   <Reveal delay={120} as="li">…</Reveal>
 * Fully disabled for prefers-reduced-motion (see styles/index.css).
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className, style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={cn('reveal', inView && 'is-visible', className)}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
