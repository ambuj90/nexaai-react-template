import { Button, Reveal } from '../components/ui';
import { finalCta } from '../data/home';

export default function FinalCta() {
  return (
    <section id="contact" className="pb-20 md:pb-28">
      <div className="container">
        <Reveal className="relative overflow-hidden theme-dark rounded-[32px] border border-transparent bg-surface px-6 py-16 text-center dark:border-line md:px-16 md:py-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[.08]"
            style={{ backgroundImage: 'radial-gradient(rgb(var(--fg)) 1px, transparent 1px)', backgroundSize: '22px 22px' }}
          />
          <div aria-hidden="true" className="absolute -bottom-40 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-display-lg">
              {finalCta.title} <em className="serif">{finalCta.titleAccent}</em> {finalCta.titleAfter}
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[17px] text-muted">{finalCta.text}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={finalCta.primary.href} variant="accent" size="lg" arrow className="w-full sm:w-auto">
                {finalCta.primary.label}
              </Button>
              <Button href={finalCta.secondary.href} variant="secondary" size="lg" className="w-full bg-transparent sm:w-auto">
                {finalCta.secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
