import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Logo } from '../ui';
import { footer, site } from '../../data/site';

function Newsletter() {
  const [done, setDone] = useState(false);
  // Wire this to your email provider (Mailchimp, Resend, ConvertKit…)
  const onSubmit = (e) => {
    e.preventDefault();
    setDone(true);
  };
  return (
    <form onSubmit={onSubmit} className="mt-6 max-w-sm">
      <label htmlFor="newsletter" className="kbd-label">
        Monthly product notes
      </label>
      <div className="mt-2 flex items-center gap-2 rounded-full border border-line bg-surface p-1 pl-4 focus-within:border-fg/30">
        <input
          id="newsletter"
          type="email"
          required
          placeholder="you@company.com"
          className="min-w-0 flex-1 bg-transparent text-[14px] text-fg placeholder:text-subtle focus:outline-none"
        />
        <button type="submit" aria-label="Subscribe" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-fg text-bg transition-opacity hover:opacity-85">
          {done ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
      <p aria-live="polite" className="mt-2 h-5 text-[13px] text-accent-ink">
        {done ? 'Thanks — you’re on the list.' : ''}
      </p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-muted">{footer.blurb}</p>
            <Newsletter />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <p className="kbd-label">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-[14px] text-muted transition-colors hover:text-fg">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-[13px] text-subtle md:flex-row md:items-center md:justify-between">
          <p>{footer.legal}</p>
          <a href={site.status.href} className="inline-flex items-center gap-2 hover:text-fg">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-accent-ink" />
            {site.status.label}
          </a>
          <ul className="flex gap-5">
            {footer.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark — an editorial sign-off */}
      <div aria-hidden="true" className="overflow-hidden">
        <p className="container select-none whitespace-nowrap pb-2 text-center text-[clamp(5rem,22vw,19rem)] font-semibold leading-[.78] tracking-[-.06em] text-fg/[.06]">
          nexa<em className="serif">ai</em>
        </p>
      </div>
    </footer>
  );
}
