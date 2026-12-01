import Icon from '../ui/Icon';
import { cn } from '../../lib/cn';

const kindStyle = {
  Trigger: 'text-signal-blue bg-signal-blue/10',
  Model: 'text-accent-ink bg-accent/20',
  Tool: 'text-fg bg-surface-3',
  Approval: 'text-signal-amber bg-signal-amber/10',
  Action: 'text-signal-rose bg-signal-rose/10',
};

/**
 * Vertical workflow canvas: nodes joined by animated dashed connectors.
 * Pass `nodes` = [{ id, label, kind, icon }].
 */
export default function AgentFlow({ nodes }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <div aria-hidden="true" className="bg-grid mask-fade absolute inset-0" />
      <div className="relative mx-auto flex max-w-sm flex-col items-stretch">
        {nodes.map((n, i) => (
          <div key={n.id} className="flex flex-col items-center">
            <div
              className={cn(
                'flex w-full items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3 shadow-card',
                n.kind === 'Approval' && 'border-signal-amber/40',
              )}
            >
              <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-lg', kindStyle[n.kind])}>
                <Icon name={n.icon} className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="kbd-label block !text-[10px]">{n.kind}</span>
                <span className="block truncate text-[14px] font-medium">{n.label}</span>
              </span>
              {n.kind === 'Approval' ? (
                <span className="rounded-full border border-signal-amber/40 px-2 py-0.5 font-mono text-[10px] text-signal-amber">waiting</span>
              ) : (
                <span className="font-mono text-[10.5px] text-subtle">0{i + 1}</span>
              )}
            </div>
            {i < nodes.length - 1 && (
              <svg aria-hidden="true" width="2" height="30" className="overflow-visible">
                <line x1="1" y1="0" x2="1" y2="30" stroke="rgb(var(--line))" strokeWidth="2" />
                <line x1="1" y1="0" x2="1" y2="30" stroke="rgb(var(--accent-ink))" strokeWidth="2" strokeDasharray="4 8" className="animate-flow" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
