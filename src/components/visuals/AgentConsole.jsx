import { useEffect, useState } from 'react';
import { Check, CircleDashed, Loader2 } from 'lucide-react';
import Window from './Window';
import useInView from '../../hooks/useInView';
import { cn } from '../../lib/cn';

const steps = [
  { label: 'Retrieve order #88213', meta: 'orders.lookup', ms: 142, tokens: null },
  { label: 'Search refund policy', meta: 'kb.search · 4 chunks', ms: 96, tokens: 1_840 },
  { label: 'Check guardrails', meta: 'pii · injection', ms: 31, tokens: null },
  { label: 'Draft reply', meta: 'nexa-large-2', ms: 812, tokens: 412 },
];

const reply =
  'Hi Sam — sorry your order arrived damaged. I’ve issued a full refund of $48.00 to your original card; it should appear within 3–5 business days. No need to return the item.';

/**
 * Hero visual: a live-looking agent run. Steps complete one by one,
 * then the reply streams in. Loops while on screen.
 */
export default function AgentConsole() {
  const [ref, inView] = useInView({ once: false, threshold: 0.3 });
  const [done, setDone] = useState(0); // completed steps
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDone(steps.length);
      setChars(reply.length);
      return undefined;
    }
    let t;
    if (done < steps.length) {
      t = setTimeout(() => setDone((d) => d + 1), done === 0 ? 700 : 650);
    } else if (chars < reply.length) {
      t = setTimeout(() => setChars((c) => Math.min(reply.length, c + 3)), 22);
    } else {
      t = setTimeout(() => {
        setDone(0);
        setChars(0);
      }, 4200);
    }
    return () => clearTimeout(t);
  }, [inView, done, chars]);

  const streaming = done === steps.length && chars < reply.length;
  const totalMs = steps.slice(0, done).reduce((s, x) => s + x.ms, 0);

  return (
    <div ref={ref}>
      <Window
        title="agents / support-triage / run_4821"
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[10.5px] text-muted">
            <span className={cn('h-1.5 w-1.5 rounded-full', done === steps.length && !streaming ? 'bg-accent-ink' : 'animate-pulse-dot bg-signal-amber')} />
            {done === steps.length && !streaming ? 'completed' : 'running'}
          </span>
        }
        bodyClassName="grid md:grid-cols-[1fr_1.15fr]"
      >
        {/* Input */}
        <div className="border-b border-line p-5 md:border-b-0 md:border-r">
          <p className="kbd-label">Input · ticket #20931</p>
          <div className="mt-3 rounded-xl border border-line bg-surface-2/60 p-3.5 text-[13.5px] leading-relaxed text-muted">
            My order arrived with a cracked screen. Can I get a refund? — Sam
          </div>

          <p className="kbd-label mt-6">Output</p>
          <div className="mt-3 min-h-[118px] text-[13.5px] leading-relaxed" aria-live="off">
            {chars === 0 ? (
              <span className="text-subtle">Waiting for steps…</span>
            ) : (
              <>
                {reply.slice(0, chars)}
                {streaming && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] animate-blink bg-fg" />}
              </>
            )}
          </div>
        </div>

        {/* Trace */}
        <div className="p-5">
          <div className="flex items-center justify-between">
            <p className="kbd-label">Trace</p>
            <p className="font-mono text-[11px] tabular-nums text-subtle">{totalMs} ms</p>
          </div>
          <ol className="mt-3 space-y-1.5">
            {steps.map((s, i) => {
              const state = i < done ? 'done' : i === done ? 'active' : 'idle';
              return (
                <li
                  key={s.label}
                  className={cn(
                    'flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-all duration-300',
                    state === 'done' && 'border-line bg-surface',
                    state === 'active' && 'border-fg/20 bg-surface-2',
                    state === 'idle' && 'border-transparent opacity-45',
                  )}
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center">
                    {state === 'done' ? (
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-accent-fg">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    ) : state === 'active' ? (
                      <Loader2 className="h-4 w-4 animate-spin text-muted" />
                    ) : (
                      <CircleDashed className="h-4 w-4 text-subtle" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium">{s.label}</span>
                    <span className="block truncate font-mono text-[10.5px] text-subtle">{s.meta}</span>
                  </span>
                  {state === 'done' && (
                    <span className="shrink-0 text-right font-mono text-[10.5px] tabular-nums text-subtle">
                      {s.ms}ms
                      {s.tokens && <span className="block">{s.tokens.toLocaleString()} tok</span>}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          {/* latency bar */}
          <div className="mt-4 flex h-1.5 overflow-hidden rounded-full bg-surface-3">
            {steps.map((s, i) => (
              <span
                key={s.label}
                className={cn('h-full transition-all duration-500', i < done ? ['bg-signal-blue', 'bg-accent-ink', 'bg-signal-amber', 'bg-fg/70'][i] : 'bg-transparent')}
                style={{ width: `${(s.ms / 1081) * 100}%` }}
              />
            ))}
          </div>
        </div>
      </Window>
    </div>
  );
}
