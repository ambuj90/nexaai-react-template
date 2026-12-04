<div align="center">

# NexaAI: AI SaaS & Technology React Template

**[Live demo](https://ambuj90.github.io/nexaai-react-template/)** · **[Case study](https://ambujsharma.com/work/nexaai-react-template/)** · Open source, MIT

![React](https://img.shields.io/badge/React_18-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_3-06B6D4?logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
[![GitHub Pages](https://img.shields.io/badge/demo-GitHub_Pages-222?logo=github)](https://ambuj90.github.io/nexaai-react-template/)

![NexaAI hero section](docs/screenshots/hero.png)

</div>

A premium, production-ready landing template for **AI startups, SaaS platforms, ML products, AI agents, automation tools and developer platforms**, built with **React 18 + Tailwind CSS 3**.

NexaAI deliberately avoids the generic "AI website" look (purple gradients, glowing orbs, glass everywhere). Instead it uses an editorial type pairing, warm neutral surfaces, a single signal-lime accent, and real product-UI compositions as visuals.

**Stack:** Vite 5 · React 18 · Tailwind CSS 3 · lucide-react icons · zero animation libraries

<img src="docs/screenshots/mobile.png" alt="NexaAI on a phone" width="260" align="right">

---

## Highlights

- **12 ready-made sections:** Hero with live agent-run console · logo marquee · tabbed platform showcase (gateway, evals, observability, guardrails) · agents & automation workflow canvas · bento feature grid · stats · interactive use cases · developer SDK code tabs + tech stack · pricing with monthly/annual toggle · testimonial wall · FAQ accordion · blog/resources · final CTA
- **Light & dark themes** — system default, persistent toggle, no flash on load
- **Token-driven design system** — every colour is a CSS variable; re-brand in one file
- **Content-driven** — all copy lives in `src/data/`, so pages are edited without touching components
- **Fully responsive** — mobile drawer navigation, stacked layouts, no horizontal scroll at 360px+
- **Accessible** — semantic landmarks, skip link, keyboard-navigable tabs (arrow keys) and accordion, ARIA states, visible focus rings, `prefers-reduced-motion` respected everywhere
- **Lightweight motion** — IntersectionObserver reveals and CSS transitions only (~19 KB gzipped app JS)
- **Deploy-ready** — Vercel, Netlify and GitHub Pages configs included

---

## Quick start

Requires **Node.js 18+** (20 recommended — see `.nvmrc`).

```bash
git clone https://github.com/ambuj90/nexaai-react-template.git
cd nexaai-react-template
npm install
npm run dev        # http://localhost:5173
```

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with hot reload |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Preview the production build locally |

---

## Project structure

```
src/
├── App.jsx                      # page composition — reorder / remove sections here
├── main.jsx
├── data/
│   ├── site.js                  # brand, navigation, footer
│   └── home.js                  # all landing-page content
├── styles/
│   ├── theme.css                # design tokens (light, dark, .theme-dark)
│   └── index.css                # Tailwind layers + small utilities
├── hooks/
│   ├── useInView.js
│   └── useTheme.js
├── lib/cn.js                    # className helper
├── components/
│   ├── ui/                      # Button, Badge, Reveal, SectionHeading, TabList/TabPanel,
│   │                            # Accordion, Marquee, ThemeToggle, Logo, Icon
│   ├── layout/                  # Navbar, Footer
│   └── visuals/                 # Window, AgentConsole, PlatformPanels, AgentFlow,
│                                # FeatureVisuals, CodeWindow
└── sections/                    # Hero, Showcase, Agents, Features, Stats, UseCases,
                                 # Developers, Pricing, Testimonials, Faq, Resources, FinalCta
```

---

## Customisation

### Content
Edit `src/data/site.js` (brand, nav, footer) and `src/data/home.js` (every section). Headings take a `title`, an optional serif-italic `titleAccent`, and `titleAfter`:

```js
export const pricing = {
  title: 'Simple pricing that',
  titleAccent: 'scales with you.',
  ...
};
```

### Colours & themes
All colours are RGB-channel CSS variables in `src/styles/theme.css`, mapped to Tailwind names in `tailwind.config.js`:

| Token          | Tailwind class          | Purpose                          |
| -------------- | ----------------------- | -------------------------------- |
| `--bg`         | `bg-bg`                 | Page background                  |
| `--surface*`   | `bg-surface`, `-2`, `-3`| Cards and raised areas           |
| `--fg`         | `text-fg`               | Primary text                     |
| `--muted`      | `text-muted`            | Secondary text                   |
| `--line`       | `border-line`           | Hairline borders                 |
| `--accent`     | `bg-accent`             | Brand fill (buttons, highlights) |
| `--accent-ink` | `text-accent-ink`       | Accent that's safe for text      |

Change the values once and both themes follow. Wrap any element in `.theme-dark` to keep it dark in both themes (used by the featured pricing card and final CTA). Opacity modifiers work: `bg-accent/20`.

### Typography
Inter Tight (UI), Instrument Serif italic (accents) and JetBrains Mono (labels) load from Google Fonts in `index.html`. Change them there and in `fontFamily` in `tailwind.config.js`.

### Logo & icons
Replace the SVG in `src/components/ui/Logo.jsx` and `public/favicon.svg`. Icons referenced by name in data files are registered in `src/components/ui/Icon.jsx` — add any [lucide](https://lucide.dev) icon there.

### Building new pages from the parts

```jsx
import { Button, Reveal, SectionHeading } from './components/ui';

export default function Careers() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Careers" title="Build the future of" accent="applied AI." />
        <Reveal className="mt-8">
          <Button href="/jobs" arrow>Open roles</Button>
        </Reveal>
      </div>
    </section>
  );
}
```

| Component         | Props (main)                                                     |
| ----------------- | ---------------------------------------------------------------- |
| `Button`          | `href`, `variant` (primary/accent/secondary/ghost), `size`, `arrow` |
| `Badge`           | `tone` (neutral/accent/blue/amber/rose), `dot`                  |
| `SectionHeading`  | `eyebrow`, `title`, `accent`, `after`, `intro`, `align`, `size` |
| `Reveal`          | `as`, `delay` (ms)                                               |
| `TabList`         | `tabs`, `value`, `onChange`, `label`, `size`                     |
| `Accordion`       | `items` (`{ q, a }`), `defaultOpen`                              |
| `Marquee`         | `speed`                                                          |
| `Window`          | `title`, `right` — frames any mockup as an app window            |

### Forms
The footer newsletter form is UI-only. Connect `onSubmit` in `src/components/layout/Footer.jsx` to your provider (Resend, Mailchimp, ConvertKit, a serverless function…).

### Images
Resources cards accept an optional `image` field (e.g. `image: '/blog/latency.jpg'` with the file in `public/blog/`); without one they render abstract cover art.

---

## Deployment

`npm run build` outputs a static site to `dist/`.

### Vercel
Import the repo at [vercel.com/new](https://vercel.com/new) — Vite is detected automatically (settings also in `vercel.json`) — and click **Deploy**.
CLI: `npm i -g vercel && vercel --prod`

### Netlify
Pick the repo at [app.netlify.com/start](https://app.netlify.com/start). Build settings come from `netlify.toml`.
CLI: `npm i -g netlify-cli && netlify deploy --build --prod`

### GitHub Pages
1. Repo **Settings → Pages → Source: GitHub Actions**.
2. Push to `main` (or run **Deploy to GitHub Pages** from the Actions tab).
3. Live at `https://<user>.github.io/<repo>/`.

The workflow sets `BASE_PATH=/<repo>/`. For a custom domain or a `<user>.github.io` repo, change it to `/`.

### Anywhere else
```bash
BASE_PATH=/optional-subfolder/ npm run build   # then upload dist/
```

> Tip: commit a `package-lock.json` (`npm install` creates one) for reproducible CI builds — the Pages workflow switches to `npm ci` automatically when it exists.

---

## Browser support
Latest Chrome, Edge, Firefox and Safari on desktop, iOS and Android.

## Credits
Placeholder companies, people and metrics are fictional. Fonts: Inter Tight, Instrument Serif, JetBrains Mono (SIL OFL). Icons: lucide (ISC).

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License
MIT — see [LICENSE](LICENSE).
