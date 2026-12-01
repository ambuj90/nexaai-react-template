import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button, Logo, ThemeToggle } from '../ui';
import { nav, site } from '../../data/site';
import { cn } from '../../lib/cn';

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close the drawer if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent')}>
      <div className="container flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <a href="#top" aria-label={`${site.name} home`} className="rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-full px-3.5 py-2 text-[14px] text-muted transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a href="#contact" className="hidden px-3 text-[14px] text-muted transition-colors hover:text-fg sm:inline">
            Sign in
          </a>
          <Button href={site.cta.href} size="sm" className="hidden sm:inline-flex">
            {site.cta.label}
          </Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={cn('grid transition-[grid-template-rows] duration-300 ease-out lg:hidden', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile" className="container flex h-[calc(100svh-64px)] flex-col pb-8 pt-2">
            <ul className="divide-y divide-line">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="flex items-center justify-between py-4 text-[20px] font-medium tracking-tight">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto grid gap-3">
              <Button href="#contact" variant="secondary" size="lg" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                Sign in
              </Button>
              <Button href={site.cta.href} size="lg" arrow tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                {site.cta.label}
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
