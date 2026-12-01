import { ArrowUpRight } from 'lucide-react';
import { Badge, Button, Reveal, SectionHeading } from '../components/ui';
import { resources } from '../data/home';
import { cn } from '../lib/cn';

// Abstract cover art per tone — swap for real images via an `image` field.
const covers = {
  blue: 'from-signal-blue/25 via-signal-blue/5',
  accent: 'from-accent/40 via-accent/10',
  amber: 'from-signal-amber/25 via-signal-amber/5',
};

export default function Resources() {
  return (
    <section id="resources" className="section">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow={resources.eyebrow} title={resources.title} accent={resources.titleAccent} />
          <Reveal>
            <Button href="#" variant="secondary" size="sm" arrow>
              All articles
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {resources.items.map((post, i) => (
            <Reveal as="article" key={post.title} delay={i * 80}>
              <a href="#" className="group block">
                <div className={cn('relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-gradient-to-br to-transparent', covers[post.tone])}>
                  {post.image ? (
                    <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  ) : (
                    <>
                      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
                      <p aria-hidden="true" className="absolute bottom-4 left-5 font-serif text-[44px] italic leading-none text-fg/80 transition-transform duration-500 group-hover:-translate-y-1">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                    </>
                  )}
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-surface opacity-0 shadow-card transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-5 flex items-center gap-3 text-[13px] text-subtle">
                  <Badge tone={post.tone === 'accent' ? 'accent' : post.tone}>{post.category}</Badge>
                  <span>{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.read}</span>
                </div>
                <h3 className="mt-3 text-[19px] leading-snug transition-colors group-hover:text-fg/75">{post.title}</h3>
                <p className="mt-2 text-[14.5px] text-muted">{post.excerpt}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
