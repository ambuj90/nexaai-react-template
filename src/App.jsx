import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import useTheme from './hooks/useTheme';
import {
  Agents, Developers, Faq, Features, FinalCta, Hero, Pricing,
  Resources, Showcase, Stats, Testimonials, UseCases,
} from './sections';

/**
 * Landing page composition. Sections are independent — reorder, remove
 * or reuse them on other pages freely.
 */
export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Showcase />
        <Agents />
        <Features />
        <Stats />
        <UseCases />
        <Developers />
        <Pricing />
        <Testimonials />
        <Faq />
        <Resources />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
