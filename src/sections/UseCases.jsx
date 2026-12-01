import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHeading } from '../components/ui';
import { useCases } from '../data/home';
import { cn } from '../lib/cn';

/** Index-style list on the left, detail card on the right. Stacks on mobile. */
export default function UseCases() {
  const [active, setActive] = useState(useCases.items[0].id);
  const item = useCases.items.find((u) => u.id === active);

  return (
    <section id="use-cases" className="section">
      <div className="container">
        <SectionHeading eyebrow={useCases.eyebrow} title={useCases.title} accent={useCases.titleAccent} after={useCases.titleAfter} />

        <Reveal className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <ul className="border-t border-line" role="tablist" aria-label="Use cases">
            {useCases.items.map((u, i) => {
              const on = u.id === active;
              return (
                <li key={u.id} className="border-b border-line">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(u.id)}
                    onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setActive(u.id)}
                    className="group flex w-full items-center gap-5 py-5 text-left"
                  >
                    <span className="font-mono text-[12px] text-subtle">0{i + 1}</span>
                    <span className={cn('flex-1 text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium tracking-tight transition-colors', on ? 'text-fg' : 'text-fg/40 group-hover:text-fg/70')}>
                      {u.label}
                    </span>
                    <ArrowUpRight className={cn('h-5 w-5 transition-all duration-300', on ? 'text-fg' : '-translate-x-1 text-fg/20')} />
                  </button>
                </li>
              );
            })}
          </ul>

          <div role="tabpanel" key={item.id} className="panel animate-[fadeIn_.4s_ease-out] relative overflow-hidden p-7 md:p-10">
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
            <div className="relative">
              <p className="text-[clamp(3.5rem,8vw,6rem)] font-semibold leading-none tracking-[-.04em]">{item.metric}</p>
              <p className="mt-3 font-serif text-[22px] italic text-muted">{item.metricLabel}</p>
              <p className="mt-8 max-w-md text-[16px]">{item.text}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11.5px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
