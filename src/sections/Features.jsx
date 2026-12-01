import { Icon, Reveal, SectionHeading } from '../components/ui';
import { LatencyVisual, RetrievalVisual } from '../components/visuals/FeatureVisuals';
import { features } from '../data/home';
import { cn } from '../lib/cn';

const visuals = { latency: LatencyVisual, retrieval: RetrievalVisual };

/** Bento grid: `size: 'lg'` items span two columns and can carry a visual. */
export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <SectionHeading eyebrow={features.eyebrow} title={features.title} accent={features.titleAccent} />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.items.map((f, i) => {
            const Visual = f.visual ? visuals[f.visual] : null;
            return (
              <Reveal
                key={f.title}
                delay={(i % 3) * 70}
                className={cn('panel flex flex-col p-6 transition-colors duration-300 hover:border-fg/20 md:p-7', f.size === 'lg' && 'lg:col-span-2')}
              >
                <div className={cn(f.size === 'lg' && 'lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-10')}>
                  <div>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2">
                      <Icon name={f.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <h3 className="mt-5 text-[18px]">{f.title}</h3>
                    <p className="mt-2 text-[14.5px] text-muted">{f.text}</p>
                  </div>
                  {Visual && (
                    <div className="lg:-mt-6">
                      <Visual />
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
