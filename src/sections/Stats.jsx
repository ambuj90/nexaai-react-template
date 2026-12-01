import { Reveal } from '../components/ui';
import { stats } from '../data/home';

export default function Stats() {
  return (
    <section aria-label="NexaAI in numbers" className="border-y border-line">
      <div className="container grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 70}
            className="border-line px-2 py-10 sm:px-6 md:py-14 [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0"
          >
            <p className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tabular-nums leading-none tracking-[-.035em]">{s.value}</p>
            <p className="mt-3 text-[14px] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
