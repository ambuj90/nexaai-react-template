import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/cn';

const variants = {
  primary: 'bg-fg text-bg hover:bg-fg/85',
  accent: 'bg-accent text-accent-fg hover:brightness-95',
  secondary: 'border border-line bg-surface text-fg hover:border-fg/25 hover:bg-surface-2',
  ghost: 'text-fg hover:bg-surface-2',
};

const sizes = {
  sm: 'h-9 px-3.5 text-[13.5px] gap-1.5',
  md: 'h-11 px-5 text-[14.5px] gap-2',
  lg: 'h-12 px-6 text-[15px] gap-2',
};

/**
 * Button / link.
 *   <Button href="#pricing" variant="accent" arrow>Start</Button>
 * Renders <a> when `href` is set, otherwise <button>.
 */
export default function Button({ href, variant = 'primary', size = 'md', arrow = false, className, children, ...rest }) {
  const classes = cn(
    'group inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-medium transition-all duration-200 active:scale-[.98]',
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  );
  return href ? (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  ) : (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
