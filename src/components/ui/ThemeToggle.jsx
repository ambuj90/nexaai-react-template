import { Moon, Sun } from 'lucide-react';
import { cn } from '../../lib/cn';

export default function ThemeToggle({ theme, onToggle, className }) {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={cn('grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg', className)}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
