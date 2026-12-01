import { Icon, Reveal, SectionHeading } from '../components/ui';
import AgentFlow from '../components/visuals/AgentFlow';
import { agents } from '../data/home';

export default function Agents() {
  return (
    <section id="agents" className="section border-y border-line bg-surface-2/40">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20 [&>*]:min-w-0">
        <div>
          <SectionHeading eyebrow={agents.eyebrow} title={agents.title} accent={agents.titleAccent} intro={agents.intro} />
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {agents.capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 70}>
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface">
                  <Icon name={c.icon} className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-4 text-[16px]">{c.title}</h3>
                <p className="mt-1.5 text-[14.5px] text-muted">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={120}>
          <AgentFlow nodes={agents.flow} />
        </Reveal>
      </div>
    </section>
  );
}
