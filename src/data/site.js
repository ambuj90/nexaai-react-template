// Global site settings: brand, navigation, footer.
export const site = {
  name: 'NexaAI',
  tagline: 'AI infrastructure for teams that ship.',
  url: 'https://nexa.ai',
  email: 'hello@nexa.ai',
  cta: { label: 'Start building', href: '#pricing' },
  secondaryCta: { label: 'Book a demo', href: '#contact' },
  status: { label: 'All systems normal', href: '#' },
};

export const nav = [
  { label: 'Product', href: '#product' },
  { label: 'Agents', href: '#agents' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'Developers', href: '#developers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
];

export const footer = {
  blurb: 'Build, deploy and observe AI agents in production — with the guardrails your security team asks for.',
  columns: [
    { title: 'Product', links: ['Platform', 'Agents', 'Model gateway', 'Evaluations', 'Observability', 'Changelog'] },
    { title: 'Developers', links: ['Documentation', 'API reference', 'SDKs', 'Cookbook', 'Status'] },
    { title: 'Company', links: ['About', 'Customers', 'Careers', 'Security', 'Contact'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'DPA', 'Subprocessors'] },
  ],
  social: [
    { label: 'X', href: '#' },
    { label: 'GitHub', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
  legal: '© 2026 Nexa Labs, Inc. All rights reserved.',
};
