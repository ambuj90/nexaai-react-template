/** @type {import('tailwindcss').Config} */

// Every colour is a CSS variable (see src/styles/theme.css) so light/dark
// themes and re-branding happen in one place.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', md: '2rem' }, screens: { '2xl': '1240px' } },
    extend: {
      colors: {
        bg: v('bg'),
        surface: { DEFAULT: v('surface'), 2: v('surface-2'), 3: v('surface-3') },
        fg: v('fg'),
        muted: v('muted'),
        subtle: v('subtle'),
        line: v('line'),
        accent: { DEFAULT: v('accent'), fg: v('accent-fg'), ink: v('accent-ink') },
        signal: { blue: v('signal-blue'), amber: v('signal-amber'), rose: v('signal-rose') },
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6.4vw, 5.5rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(2.25rem, 4.6vw, 3.75rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
      },
      borderRadius: { xl: '14px', '2xl': '20px', '3xl': '28px' },
      boxShadow: {
        card: '0 1px 0 rgb(var(--shadow) / .04), 0 12px 32px -16px rgb(var(--shadow) / .18)',
        lift: '0 1px 0 rgb(var(--shadow) / .04), 0 30px 60px -30px rgb(var(--shadow) / .35)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(.16,1,.3,1)' },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        blink: { '50%': { opacity: '0' } },
        flow: { to: { strokeDashoffset: '-24' } },
        pulseDot: { '0%,100%': { opacity: '.35' }, '50%': { opacity: '1' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        blink: 'blink 1s steps(1) infinite',
        flow: 'flow 1.2s linear infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
