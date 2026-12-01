import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { TabList } from '../ui/Tabs';

// Very small, dependency-free highlighter: strings, comments, keywords.
const KW = /\b(import|from|const|await|new|print|console|curl|def|return)\b/g;

function highlight(line) {
  const out = [];
  let rest = line;
  let key = 0;
  const push = (text, cls) => out.push(cls ? <span key={key++} className={cls}>{text}</span> : <span key={key++}>{text}</span>);

  // split into string literals vs. code
  const parts = rest.split(/("[^"]*"|'[^']*')/g);
  parts.forEach((p) => {
    if (/^["']/.test(p)) return push(p, 'text-accent-ink');
    let last = 0;
    p.replace(KW, (m, _g, idx) => {
      if (idx > last) push(p.slice(last, idx));
      push(m, 'text-signal-blue');
      last = idx + m.length;
      return m;
    });
    if (last < p.length) push(p.slice(last));
  });
  rest = '';
  return out;
}

/** Tabbed code sample with copy button. snippets = [{ id, label, code }] */
export default function CodeWindow({ snippets }) {
  const [active, setActive] = useState(snippets[0].id);
  const [copied, setCopied] = useState(false);
  const current = snippets.find((s) => s.id === active) ?? snippets[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-3 py-2">
        <TabList tabs={snippets} value={active} onChange={setActive} label="Code language" size="sm" className="border-0 bg-transparent p-0" />
        <button type="button" onClick={copy} aria-label="Copy code" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-3 hover:text-fg">
          {copied ? <Check className="h-4 w-4 text-accent-ink" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
      <pre key={current.id} className="animate-[fadeIn_.3s_ease-out] overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75]">
        <code>
          {current.code.split('\n').map((line, i) => (
            <span key={i} className="grid grid-cols-[28px_1fr]">
              <span aria-hidden="true" className="select-none text-subtle/70">{i + 1}</span>
              <span>{highlight(line)}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
