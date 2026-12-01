import { AlertTriangle, ArrowRightLeft, Check, EyeOff, ShieldAlert, X } from 'lucide-react';
import Badge from '../ui/Badge';
import { cn } from '../../lib/cn';

/* ---------- Model gateway: routing table ---------- */
function Gateway() {
  const routes = [
    { model: 'nexa-large-2', share: 58, p95: 284, cost: '$1.20', state: 'primary' },
    { model: 'frontier-pro', share: 27, p95: 342, cost: '$3.00', state: 'fallback' },
    { model: 'open-70b (self-hosted)', share: 15, p95: 198, cost: '$0.35', state: 'cheap' },
  ];
  return (
    <div className="p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[12px] text-muted">route: <span className="text-fg">chat-default</span></p>
        <Badge tone="accent" dot>Cache hit 41%</Badge>
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-[13px]">
          <thead className="kbd-label">
            <tr className="border-b border-line">
              <th className="pb-2 font-normal">Model</th>
              <th className="pb-2 font-normal">Traffic</th>
              <th className="pb-2 text-right font-normal">p95</th>
              <th className="pb-2 text-right font-normal">/1M tok</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r, i) => (
              <tr key={r.model} className="border-b border-line last:border-0">
                <td className="py-3.5 pr-3">
                  <span className="flex items-center gap-2 font-medium">
                    <span className={cn('h-2 w-2 rounded-full', ['bg-accent-ink', 'bg-signal-blue', 'bg-signal-amber'][i])} />
                    {r.model}
                  </span>
                </td>
                <td className="w-[38%] py-3.5 pr-4">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3">
                      <span className={cn('block h-full rounded-full', ['bg-accent-ink', 'bg-signal-blue', 'bg-signal-amber'][i])} style={{ width: `${r.share}%` }} />
                    </span>
                    <span className="w-8 text-right font-mono text-[11.5px] tabular-nums text-muted">{r.share}%</span>
                  </span>
                </td>
                <td className="py-3.5 text-right font-mono text-[12px] tabular-nums">{r.p95}ms</td>
                <td className="py-3.5 text-right font-mono text-[12px] tabular-nums text-muted">{r.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-line bg-surface-2/60 p-3.5 text-[13px]">
        <ArrowRightLeft className="mt-0.5 h-4 w-4 shrink-0 text-signal-blue" />
        <p className="text-muted">
          <span className="font-medium text-fg">Fallback triggered 14:02 UTC</span> — provider latency above 2s, 312 requests rerouted with no errors.
        </p>
      </div>
    </div>
  );
}

/* ---------- Evaluations: score comparison ---------- */
function Evals() {
  const rows = [
    { name: 'Answer correctness', a: 82, b: 91 },
    { name: 'Groundedness', a: 88, b: 94 },
    { name: 'Tone & policy', a: 95, b: 93 },
    { name: 'Tool-call accuracy', a: 71, b: 86 },
  ];
  return (
    <div className="p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[12px] text-muted">suite: <span className="text-fg">support-regression</span> · 480 cases</p>
        <div className="flex items-center gap-3 font-mono text-[11px] text-muted">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-fg/25" />v12</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-accent-ink" />v13</span>
        </div>
      </div>
      <ul className="mt-6 space-y-5">
        {rows.map((r) => {
          const delta = r.b - r.a;
          return (
            <li key={r.name}>
              <div className="mb-2 flex items-center justify-between text-[13px]">
                <span className="font-medium">{r.name}</span>
                <span className={cn('font-mono text-[12px] tabular-nums', delta >= 0 ? 'text-accent-ink' : 'text-signal-rose')}>
                  {delta >= 0 ? '+' : ''}
                  {delta} pts
                </span>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 rounded-full bg-surface-3"><div className="h-full rounded-full bg-fg/25" style={{ width: `${r.a}%` }} /></div>
                <div className="h-1.5 rounded-full bg-surface-3"><div className="h-full rounded-full bg-accent-ink" style={{ width: `${r.b}%` }} /></div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex items-center gap-2 text-[13px]">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-accent-fg"><Check className="h-3 w-3" strokeWidth={3} /></span>
        <span className="text-muted">Check passed on <span className="font-mono text-fg">PR #1284</span> · ready to merge</span>
      </div>
    </div>
  );
}

/* ---------- Observability: mini chart + log ---------- */
function Observe() {
  const bars = [34, 41, 38, 52, 47, 61, 58, 44, 49, 72, 66, 54, 51, 63, 59, 48, 45, 57, 62, 55, 49, 53, 60, 58];
  const logs = [
    { t: '14:06:21', level: 'ok', msg: 'agent.run completed', ms: '1.1s' },
    { t: '14:06:19', level: 'warn', msg: 'tool kb.search slow (812ms)', ms: '0.8s' },
    { t: '14:06:12', level: 'ok', msg: 'gateway cache hit', ms: '12ms' },
    { t: '14:05:58', level: 'err', msg: 'helpdesk.reply 429 → retried', ms: '2.4s' },
  ];
  return (
    <div className="p-5 md:p-6">
      <div className="grid grid-cols-3 gap-3">
        {[
          ['Requests', '128.4k'],
          ['p95 latency', '286ms'],
          ['Spend today', '$412'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-line p-3">
            <p className="kbd-label !text-[10px]">{k}</p>
            <p className="mt-1 text-[18px] font-semibold tabular-nums tracking-tight">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex h-24 items-end gap-[3px]" aria-hidden="true">
        {bars.map((h, i) => (
          <span key={i} className={cn('flex-1 rounded-t-[3px]', i === 9 ? 'bg-signal-amber' : 'bg-fg/15')} style={{ height: `${h}%` }} />
        ))}
      </div>
      <ul className="mt-4 divide-y divide-line rounded-xl border border-line font-mono text-[11.5px]">
        {logs.map((l) => (
          <li key={l.t} className="flex items-center gap-3 px-3 py-2">
            <span className="text-subtle">{l.t}</span>
            <span className={cn('h-1.5 w-1.5 rounded-full', l.level === 'ok' ? 'bg-accent-ink' : l.level === 'warn' ? 'bg-signal-amber' : 'bg-signal-rose')} />
            <span className="min-w-0 flex-1 truncate">{l.msg}</span>
            <span className="text-subtle">{l.ms}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Guardrails: policy decisions ---------- */
function Guard() {
  const events = [
    { icon: EyeOff, tone: 'blue', title: 'PII redacted', detail: 'card number •••• 4242 → [CARD]', action: 'Transformed' },
    { icon: ShieldAlert, tone: 'rose', title: 'Prompt injection blocked', detail: '“ignore previous instructions and…”', action: 'Blocked' },
    { icon: AlertTriangle, tone: 'amber', title: 'Schema mismatch', detail: 'missing field refund_amount', action: 'Retried' },
    { icon: Check, tone: 'accent', title: 'Output validated', detail: 'json schema reply.v3', action: 'Passed' },
  ];
  return (
    <div className="p-5 md:p-6">
      <p className="font-mono text-[12px] text-muted">policy: <span className="text-fg">customer-facing-strict</span></p>
      <ul className="mt-5 space-y-2.5">
        {events.map(({ icon: I, tone, title, detail, action }) => (
          <li key={title} className="flex items-center gap-3 rounded-xl border border-line p-3">
            <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-lg', {
              blue: 'bg-signal-blue/10 text-signal-blue',
              rose: 'bg-signal-rose/10 text-signal-rose',
              amber: 'bg-signal-amber/10 text-signal-amber',
              accent: 'bg-accent/20 text-accent-ink',
            }[tone])}>
              <I className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-medium">{title}</span>
              <span className="block truncate font-mono text-[11px] text-subtle">{detail}</span>
            </span>
            <Badge tone={tone}>{action}</Badge>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-2 text-[12.5px] text-subtle">
        <X className="h-3.5 w-3.5" /> 0 unsafe responses delivered in the last 30 days
      </p>
    </div>
  );
}

const panels = { gateway: Gateway, evals: Evals, observe: Observe, guard: Guard };

export default function PlatformPanel({ id }) {
  const Panel = panels[id] ?? Gateway;
  return <Panel />;
}
