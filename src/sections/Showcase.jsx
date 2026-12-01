import { useState } from 'react';
import { Check } from 'lucide-react';
import { Reveal, SectionHeading, TabList, TabPanel } from '../components/ui';
import PlatformPanel from '../components/visuals/PlatformPanels';
import Window from '../components/visuals/Window';
import { showcase } from '../data/home';

export default function Showcase() {
  const [tab, setTab] = useState(showcase.tabs[0].id);
  const current = showcase.tabs.find((t) => t.id === tab);

  return (
    <section id="product" className="section">
      <div className="container">
        <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} accent={showcase.titleAccent} after={showcase.titleAfter} intro={showcase.intro} />

        <Reveal className="mt-12">
          <TabList tabs={showcase.tabs} value={tab} onChange={setTab} label="Platform modules" />
        </Reveal>

        <Reveal className="mt-8 grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-14 [&>*]:min-w-0">
          <TabPanel id={tab} className="lg:pt-6">
            <h3 className="text-display-md">{current.title}</h3>
            <p className="mt-4 text-muted">{current.text}</p>
            <ul className="mt-7 space-y-3">
              {current.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15px]">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/25 text-accent-ink">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </TabPanel>

          <Window title={`nexa.ai / ${current.label.toLowerCase()}`}>
            <TabPanel id={tab}>
              <PlatformPanel id={tab} />
            </TabPanel>
          </Window>
        </Reveal>
      </div>
    </section>
  );
}
