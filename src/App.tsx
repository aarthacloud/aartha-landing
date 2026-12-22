import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navigation, NavTheme } from './components/Navigation';
import { HeroScene } from './components/HeroScene';
import { TransactionStory } from './components/TransactionStory';
import { ProductExplorer } from './components/ProductExplorer';
import { FinancialClarity } from './components/FinancialClarity';
import { EditionSelector } from './components/EditionSelector';
import { BrandReveal } from './components/BrandReveal';
import { InfoModal } from './components/InfoModal';

const LIGHT_SECTIONS = new Set(['transaction', 'workspace', 'editions']);

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [navTheme, setNavTheme] = useState<NavTheme>('dark');
  const [playTrigger, setPlayTrigger] = useState(0);
  const [modal, setModal] = useState<{ open: boolean; title: string; body: string }>({
    open: false,
    title: '',
    body: '',
  });

  useEffect(() => {
    const ids = ['hero', 'transaction', 'workspace', 'insights', 'editions', 'download'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id);
          setNavTheme(LIGHT_SECTIONS.has(id) ? 'light' : 'dark');
        }
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: [0, 0.25, 0.5, 0.75] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleWatchMotion = () => {
    const el = document.getElementById('transaction');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      setPlayTrigger((n) => n + 1);
    }, 550);
  };

  const openGetModal = () => {
    setModal({
      open: true,
      title: 'Get AARTHA Business Suite',
      body: 'This standalone landing experience showcases AARTHA using local sample data. Connect your official installer download link or distribution URL here before publishing live.',
    });
  };

  const openFooterModal = (topic: string) => {
    setModal({
      open: true,
      title: topic,
      body: `Connect your verified ${topic.toLowerCase()} URL before publishing this landing page to production.`,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navigation
        activeSection={activeSection}
        theme={navTheme}
        onGetClick={openGetModal}
      />

      <main id="main-content">
        <HeroScene onWatchMotion={handleWatchMotion} />
        <TransactionStory playTrigger={playTrigger} />
        <ProductExplorer />
        <FinancialClarity />
        <EditionSelector />
        <BrandReveal onGetClick={openGetModal} onFooterLink={openFooterModal} />
      </main>

      <InfoModal
        open={modal.open}
        title={modal.title}
        body={modal.body}
        onClose={() => setModal((m) => ({ ...m, open: false }))}
      />
    </MotionConfig>
  );
};

export default App;
