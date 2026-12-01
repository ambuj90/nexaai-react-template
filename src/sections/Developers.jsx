import { Check } from 'lucide-react';
import { Reveal, SectionHeading } from '../components/ui';
import CodeWindow from '../components/visuals/CodeWindow';
import { developers } from '../data/home';

export default function Developers() {
  const groups = [...new Set(developers.stack.map((s) => s.group))];

  return (
    <section id="developers" className="section">
      <div className="container">
        <div className="grid items-start gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16 [&>*]:min-w-0">
          <div>
            <SectionHeading eyebrow={developers.eyebrow} title={developers.title} accent={developers.titleAccent} intro={developers.intro} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {developers.points.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 60} className="flex items-center gap-2.5 text-[14.5px]">
                  <Check className="h-4 w-4 shrink-0 text-accent-ink" strokeWidth={2.5} />
                  {p}
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={120}>
            <CodeWindow snippets={developers.snippets} />
          </Reveal>
        </div>

        {/* Technology stack / integrations */}
        <Reveal className="mt-20">
          <p className="kbd-label">Works with your stack</p>
          <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g) => (
              <div key={g} className="bg-bg p-6">
                <p className="font-serif text-[20px] italic text-muted">{g}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {developers.stack
                    .filter((s) => s.group === g)
                    .map((s) => (
                      <li key={s.name} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-[13.5px] font-medium">
                        {s.name}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
