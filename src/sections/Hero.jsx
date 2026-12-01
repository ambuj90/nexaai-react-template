import { ArrowUpRight } from 'lucide-react';
import { Button, Marquee, Reveal } from '../components/ui';
import AgentConsole from '../components/visuals/AgentConsole';
import { hero, logos } from '../data/home';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      {/* quiet background: dotted grid fading out + one soft accent wash */}
      <div aria-hidden="true" className="bg-grid mask-fade pointer-events-none absolute inset-x-0 top-0 h-[720px] opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-280px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl dark:bg-accent/[.06]" />

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <a
              href={hero.badge.href}
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 text-[13px] text-muted transition-colors hover:border-fg/25 hover:text-fg"
            >
              <span className="rounded-full bg-accent px-2 py-0.5 text-[11.5px] font-semibold text-accent-fg">{hero.badge.tag}</span>
              {hero.badge.text}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
            </a>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 text-display-xl font-semibold">
              {hero.titleBefore} <em className="serif">{hero.titleAccent}</em> {hero.titleAfter}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-muted md:text-[18.5px]">{hero.subtitle}</p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={hero.primary.href} size="lg" arrow className="w-full sm:w-auto">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="secondary" size="lg" className="w-full sm:w-auto">
              {hero.secondary.label}
            </Button>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-4 text-[13px] text-subtle">{hero.note}</p>
          </Reveal>
        </div>

        <Reveal delay={360} className="relative mx-auto mt-14 max-w-5xl md:mt-20">
          <AgentConsole />
        </Reveal>

        <div className="mt-16 md:mt-20">
          <p className="text-center text-[13px] text-subtle">Powering AI products at 2,400+ companies</p>
          <Marquee className="mt-6">
            {logos.map((name) => (
              <span key={name} className="mx-8 whitespace-nowrap text-[19px] font-semibold tracking-tight text-fg/35 md:mx-12">
                {name}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
