import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button, Reveal, SectionHeading } from '../components/ui';
import { pricing } from '../data/home';
import { cn } from '../lib/cn';

function BillingToggle({ annual, onChange }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1" role="radiogroup" aria-label="Billing period">
      {[
        [false, 'Monthly'],
        [true, 'Annual'],
      ].map(([val, label]) => (
        <button
          key={label}
          type="button"
          role="radio"
          aria-checked={annual === val}
          onClick={() => onChange(val)}
          className={cn('flex items-center gap-2 rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors', annual === val ? 'bg-fg text-bg' : 'text-muted hover:text-fg')}
        >
          {label}
          {val && <span className={cn('rounded-full px-1.5 text-[11px]', annual ? 'bg-accent text-accent-fg' : 'bg-accent/25 text-accent-ink')}>{pricing.annualDiscountLabel}</span>}
        </button>
      ))}
    </div>
  );
}

function Price({ plan, annual }) {
  const value = annual ? plan.annual : plan.monthly;
  if (value === null) return <p className="text-[42px] font-semibold leading-none tracking-[-.03em]">Custom</p>;
  return (
    <p className="flex items-baseline gap-1">
      <span className="text-[42px] font-semibold leading-none tracking-[-.03em] tabular-nums">${value}</span>
    </p>
  );
}

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="section border-t border-line bg-surface-2/40">
      <div className="container">
        <SectionHeading align="center" eyebrow={pricing.eyebrow} title={pricing.title} accent={pricing.titleAccent} intro={pricing.intro} />
        <Reveal className="mt-8 flex justify-center">
          <BillingToggle annual={annual} onChange={setAnnual} />
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-6xl gap-4 lg:grid-cols-3">
          {pricing.plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              delay={i * 80}
              className={cn(
                'relative flex flex-col rounded-3xl border p-7 md:p-8',
                plan.featured ? 'theme-dark border-transparent bg-surface shadow-lift dark:border-accent/30' : 'border-line bg-surface',
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[18px]">{plan.name}</h3>
                {plan.featured && <span className="rounded-full bg-accent px-2.5 py-0.5 text-[12px] font-semibold text-accent-fg">Most popular</span>}
              </div>
              <p className="mt-2 text-[14px] text-muted">{plan.description}</p>
              <div className="mt-8">
                <Price plan={plan} annual={annual} />
                <p className="mt-2 text-[13px] text-muted">
                  {plan.unit}
                  {annual && plan.annual ? ', billed annually' : ''}
                </p>
              </div>
              <Button
                href="#contact"
                variant={plan.featured ? 'accent' : 'secondary'}
                className="mt-8 w-full"
                arrow={plan.featured}
              >
                {plan.cta}
              </Button>
              <ul className={cn('mt-8 space-y-3 border-t pt-6 text-[14px]', 'border-line')}>
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className={cn('mt-0.5 h-4 w-4 shrink-0', 'text-accent-ink')} strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-[13px] text-subtle">Prices in USD. Usage beyond included tokens billed at provider list price.</p>
      </div>
    </section>
  );
}
