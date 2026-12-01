import { Reveal, SectionHeading } from '../components/ui';
import { testimonials } from '../data/home';
import { cn } from '../lib/cn';

const initials = (name) => name.split(' ').map((p) => p[0]).slice(0, 2).join('');
const avatarTone = ['bg-accent/30 text-accent-ink', 'bg-signal-blue/15 text-signal-blue', 'bg-signal-amber/15 text-signal-amber', 'bg-surface-3 text-fg'];

/** Masonry-style quote wall (CSS columns — no JS layout). */
export default function Testimonials() {
  return (
    <section id="customers" className="section">
      <div className="container">
        <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} accent={testimonials.titleAccent} />
        <div className="mt-12 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {testimonials.items.map((t, i) => (
            <Reveal as="figure" key={t.name} delay={(i % 3) * 70} className={cn('panel break-inside-avoid p-6 md:p-7', i === 0 && 'md:p-8')}>
              <blockquote className={cn('leading-relaxed', i === 0 ? 'font-serif text-[24px] leading-snug' : 'text-[15.5px]')}>“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span aria-hidden="true" className={cn('grid h-9 w-9 place-items-center rounded-full text-[12.5px] font-semibold', avatarTone[i % avatarTone.length])}>
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block text-[14px] font-medium">{t.name}</span>
                  <span className="block text-[13px] text-muted">{t.role}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
