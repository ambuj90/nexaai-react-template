import {
  Brain, Coins, Database, GitBranch, Gauge, Globe, Inbox, Lock, Search, Send,
  ShieldCheck, Sparkles, UserCheck, Workflow, Wrench,
} from 'lucide-react';

// Map of icon names usable from data files. Add more lucide icons here as needed.
const registry = { Brain, Coins, Database, GitBranch, Gauge, Globe, Inbox, Lock, Search, Send, ShieldCheck, Sparkles, UserCheck, Workflow, Wrench };

/** Render a lucide icon by name: <Icon name="Brain" className="h-4 w-4" /> */
export default function Icon({ name, ...props }) {
  const Cmp = registry[name] ?? Sparkles;
  return <Cmp aria-hidden="true" strokeWidth={1.75} {...props} />;
}
