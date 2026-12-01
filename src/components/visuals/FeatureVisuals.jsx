import { cn } from '../../lib/cn';

/** Latency distribution across regions (bento card visual). */
export function LatencyVisual() {
  const regions = [
    ['us-east', 182], ['us-west', 204], ['eu-west', 196], ['eu-central', 221],
    ['ap-south', 268], ['ap-northeast', 241], ['sa-east', 287],
  ];
  const max = 320;
  return (
    <ul className="mt-6 space-y-2" aria-label="p95 latency by region">
      {regions.map(([r, ms]) => (
        <li key={r} className="grid grid-cols-[92px_1fr_48px] items-center gap-3 font-mono text-[11px]">
          <span className="text-subtle">{r}</span>
          <span className="h-1.5 overflow-hidden rounded-full bg-surface-3">
            <span className={cn('block h-full rounded-full', ms < 250 ? 'bg-accent-ink' : 'bg-signal-amber')} style={{ width: `${(ms / max) * 100}%` }} />
          </span>
          <span className="text-right tabular-nums">{ms}ms</span>
        </li>
      ))}
    </ul>
  );
}

/** Retrieval results with relevance scores (bento card visual). */
export function RetrievalVisual() {
  const hits = [
    ['refund-policy.md', '§3.2 Damaged items', 0.94],
    ['shipping-faq.md', 'Carrier claims', 0.81],
    ['returns.pdf', 'p.4 Exceptions', 0.72],
  ];
  return (
    <div className="mt-6">
      <div className="flex items-center gap-2 rounded-lg border border-line bg-surface-2/60 px-3 py-2 font-mono text-[11.5px] text-muted">
        <span className="text-subtle">query</span> “refund for damaged item”
      </div>
      <ul className="mt-2 space-y-1.5">
        {hits.map(([file, sec, score]) => (
          <li key={file} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-medium">{file}</span>
              <span className="block truncate font-mono text-[10.5px] text-subtle">{sec}</span>
            </span>
            <span className="font-mono text-[11.5px] tabular-nums text-accent-ink">{score.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
