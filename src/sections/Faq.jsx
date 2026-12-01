import { Accordion, Button, Reveal, SectionHeading } from '../components/ui';
import { faq } from '../data/home';
import { site } from '../data/site';

export default function Faq() {
  return (
    <section id="faq" className="section border-t border-line">
      <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={faq.eyebrow} title={faq.title} accent={faq.titleAccent} />
          <Reveal className="mt-8">
            <p className="text-muted">Can’t find what you need?</p>
            <Button href={`mailto:${site.email}`} variant="secondary" size="sm" className="mt-4" arrow>
              Contact support
            </Button>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <Accordion items={faq.items} />
        </Reveal>
      </div>
    </section>
  );
}
